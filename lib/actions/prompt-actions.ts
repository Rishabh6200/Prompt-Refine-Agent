"use server";

import { and, desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { prompts, Prompt, Session } from "@/lib/db/schema";
import { promptSchema, PromptFormValues } from "@/lib/validations/prompt.schema";
import { getCurrentSession, getOrCreateSession } from "@/lib/session";
import { optimizeErrorMessage, optimizePrompt } from "@/lib/ai/optimize";

export async function optimizePromptAction(
   input: PromptFormValues,
): Promise<{ success: boolean; optimizedPrompt?: string; saved?: boolean; error?: string }> {
   const validated = promptSchema.safeParse(input);
   if (!validated.success) {
      return { success: false, error: validated.error.issues[0]?.message ?? "Invalid input" };
   }

   try {
      const optimizedPrompt = await optimizePrompt(validated.data);

      let saved = false;
      if (db) {
         try {
            const session = await getOrCreateSession();
            await db
               .insert(prompts)
               .values({
                  sessionId: session?.id ?? null,
                  prompt: validated.data.prompt.trim(),
                  optimizedPrompt: optimizedPrompt.trim(),
                  category: validated.data.category,
                  mode: validated.data.mode,
               })
               .returning();
            saved = true;
         } catch (saveError) {
            console.error("Auto-save prompt failed:", saveError);
         }
      }

      return { success: true, optimizedPrompt, saved };
   } catch (error) {
      console.error("Failed to optimize prompt:", error);
      return { success: false, error: optimizeErrorMessage(error) };
   }
}

export interface SavePromptInput {
   sessionId?: string;
   prompt: string;
   optimizedPrompt: string;
   category: string;
   mode: string;
}

export async function savePromptAction(input: SavePromptInput): Promise<{ success: boolean; data?: Prompt; error?: string }> {
   if (!db) {
      return { success: false, error: "DATABASE_URL is not configured. Please set DATABASE_URL in your .env file." };
   }

   try {
      const validated = promptSchema.safeParse({
         prompt: input.prompt,
         category: input.category,
         mode: input.mode,
      });

      if (!validated.success) {
         return { success: false, error: validated.error.issues[0]?.message ?? "Invalid input" };
      }

      // Automatically obtain or create a temporary browser session if none is passed
      let resolvedSessionId = input.sessionId;
      if (!resolvedSessionId) {
         const session = await getOrCreateSession();
         resolvedSessionId = session?.id;
      }

      const [inserted] = await db
         .insert(prompts)
         .values({
            sessionId: resolvedSessionId ?? null,
            prompt: input.prompt.trim(),
            optimizedPrompt: input.optimizedPrompt.trim(),
            category: input.category,
            mode: input.mode,
         })
         .returning();

      return { success: true, data: inserted };
   } catch (error) {
      console.error("Failed to save prompt:", error);
      return { success: false, error: error instanceof Error ? error.message : "Failed to save prompt to database" };
   }
}

export async function getRecentPromptsAction(limit = 10, sessionId?: string): Promise<{ success: boolean; data?: Prompt[]; error?: string }> {
   if (!db) {
      return { success: false, error: "DATABASE_URL is not configured." };
   }

   try {
      // If sessionId is not provided, check the current browser session
      let targetSessionId = sessionId;
      if (!targetSessionId) {
         const session = await getCurrentSession();
         targetSessionId = session?.id;
      }

      // If user has no active session, they have no saved prompts yet
      if (!targetSessionId) {
         return { success: true, data: [] };
      }

      const records = await db
         .select()
         .from(prompts)
         .where(eq(prompts.sessionId, targetSessionId))
         .orderBy(desc(prompts.createdAt))
         .limit(limit);

      return { success: true, data: records };
   } catch (error) {
      console.error("Failed to fetch prompts:", error);
      return { success: false, error: error instanceof Error ? error.message : "Failed to fetch prompts" };
   }
}

export async function deletePromptAction(id: string): Promise<{ success: boolean; error?: string }> {
   if (!db) {
      return { success: false, error: "DATABASE_URL is not configured." };
   }

   try {
      const currentSession = await getCurrentSession();
      if (currentSession) {
         await db
            .delete(prompts)
            .where(and(eq(prompts.id, id), eq(prompts.sessionId, currentSession.id)));
      } else {
         await db.delete(prompts).where(eq(prompts.id, id));
      }
      return { success: true };
   } catch (error) {
      console.error("Failed to delete prompt:", error);
      return { success: false, error: error instanceof Error ? error.message : "Failed to delete prompt" };
   }
}

export async function getSessionInfoAction(): Promise<{ success: boolean; session?: Session | null; error?: string }> {
   try {
      const session = await getCurrentSession();
      return { success: true, session };
   } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : "Failed to get session" };
   }
}
