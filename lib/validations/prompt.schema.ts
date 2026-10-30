import { z } from "zod";

export const promptSchema = z.object({
   prompt: z.string().trim().min(10, "Prompt must be at least 10 characters.").max(5000, "Prompt must not exceed 5,000 characters."),
   category: z.enum(["general", "coding", "writing", "research", "marketing", "image-generation"]),
   mode: z.enum(["quick", "detailed", "expert"]),
});

export type PromptFormValues = z.infer<typeof promptSchema>;