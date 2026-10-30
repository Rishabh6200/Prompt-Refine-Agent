import { relations, sql } from "drizzle-orm";
import { index, pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

export const sessions = pgTable("sessions", {
   id: uuid("id").primaryKey().default(sql`uuidv7()`),
   userAgent: text("user_agent"),
   ipAddress: varchar("ip_address", { length: 45 }),
   createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
   lastActiveAt: timestamp("last_active_at", { withTimezone: true }).defaultNow().notNull(),
   expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
});

export const prompts = pgTable(
   "prompts",
   {
      id: uuid("id").primaryKey().default(sql`uuidv7()`),
      sessionId: uuid("session_id").references(() => sessions.id, { onDelete: "cascade" }),
      prompt: text("prompt").notNull(),
      optimizedPrompt: text("optimized_prompt").notNull(),
      category: varchar("category", { length: 64 }).notNull(),
      mode: varchar("mode", { length: 64 }).notNull(),
      createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
      updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
   },
   (table) => [
      index("prompts_session_id_idx").on(table.sessionId),
   ]
);

export const sessionsRelations = relations(sessions, ({ many }) => ({
   prompts: many(prompts),
}));

export const promptsRelations = relations(prompts, ({ one }) => ({
   session: one(sessions, {
      fields: [prompts.sessionId],
      references: [sessions.id],
   }),
}));

export type Session = typeof sessions.$inferSelect;
export type NewSession = typeof sessions.$inferInsert;
export type Prompt = typeof prompts.$inferSelect;
export type NewPrompt = typeof prompts.$inferInsert;
