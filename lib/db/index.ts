import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import * as schema from "@/lib/db/schema";

const connectionString = process.env.DATABASE_URL;

const globalForDb = globalThis as unknown as {
   conn: postgres.Sql | undefined;
};

const client = globalForDb.conn ?? (connectionString ? postgres(connectionString) : null);

if (process.env.NODE_ENV !== "production" && client) {
   globalForDb.conn = client;
}

export const db = client ? drizzle(client, { schema }) : null;
