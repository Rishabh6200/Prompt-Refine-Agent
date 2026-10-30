import { cookies, headers } from "next/headers";
import { and, eq, gt } from "drizzle-orm";
import { db } from "@/lib/db";
import { Session, sessions } from "@/lib/db/schema";

export const SESSION_COOKIE_NAME = "prompt_refine_agent_session";
export const SESSION_MAX_AGE_SECONDS = 30 * 24 * 60 * 60; // 30 days

/**
 * Retrieves the active session for the current browser without modifying state.
 * Safe to call in Server Components, Server Actions, or Route Handlers.
 */
export async function getCurrentSession(): Promise<Session | null> {
   if (!db) return null;

   try {
      const cookieStore = await cookies();
      const sessionId = cookieStore.get(SESSION_COOKIE_NAME)?.value;
      if (!sessionId) return null;

      const now = new Date();
      const [existing] = await db
         .select()
         .from(sessions)
         .where(and(eq(sessions.id, sessionId), gt(sessions.expiresAt, now)))
         .limit(1);

      return existing ?? null;
   } catch (error) {
      console.error("Failed to retrieve current session:", error);
      return null;
   }
}

/**
 * Retrieves the current session or creates a new temporary session row in PostgreSQL
 * and sets an HTTP-only cookie on the client browser.
 * Should be called inside Server Actions or Route Handlers.
 */
export async function getOrCreateSession(): Promise<Session | null> {
   if (!db) return null;

   const now = new Date();
   const expiresAt = new Date(now.getTime() + SESSION_MAX_AGE_SECONDS * 1000);
   const existing = await getCurrentSession();

   if (existing) {
      // Sliding window: update lastActiveAt if older than 5 minutes
      const fiveMinutesAgo = new Date(now.getTime() - 5 * 60 * 1000);
      if (existing.lastActiveAt < fiveMinutesAgo) {
         try {
            await db
               .update(sessions)
               .set({
                  lastActiveAt: now,
                  expiresAt,
               })
               .where(eq(sessions.id, existing.id));

            const cookieStore = await cookies();
            cookieStore.set(SESSION_COOKIE_NAME, existing.id, {
               httpOnly: true,
               secure: process.env.NODE_ENV === "production",
               sameSite: "lax",
               path: "/",
               maxAge: SESSION_MAX_AGE_SECONDS,
            });
         } catch (err) {
            console.error("Failed to touch session:", err);
         }
      }
      return existing;
   }

   try {
      const headerList = await headers();
      const userAgent = headerList.get("user-agent") ?? null;
      const forwardedFor = headerList.get("x-forwarded-for");
      const ipAddress = forwardedFor ? forwardedFor.split(",")[0].trim() : (headerList.get("x-real-ip") ?? null);

      const [created] = await db
         .insert(sessions)
         .values({
            userAgent,
            ipAddress,
            expiresAt,
         })
         .returning();

      const cookieStore = await cookies();
      cookieStore.set(SESSION_COOKIE_NAME, created.id, {
         httpOnly: true,
         secure: process.env.NODE_ENV === "production",
         sameSite: "lax",
         path: "/",
         maxAge: SESSION_MAX_AGE_SECONDS,
      });

      return created;
   } catch (error) {
      console.error("Failed to create temporary session:", error);
      return null;
   }
}
