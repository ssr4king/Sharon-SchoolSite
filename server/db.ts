import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "@shared/schema";

const { Pool } = pg;

// In production we require a real database,
// but in local development we fall back to an in-memory mock
// so the site can run without PostgreSQL.
if (!process.env.DATABASE_URL && process.env.NODE_ENV === "production") {
  throw new Error(
    "DATABASE_URL must be set in production. Did you forget to provision a database?",
  );
}

export const pool =
  process.env.DATABASE_URL && process.env.NODE_ENV === "production"
    ? new Pool({ connectionString: process.env.DATABASE_URL })
    : null;

type AnyTable = unknown;

const memoryDb = {
  insert: (_table: AnyTable) => ({
    values: (value: any) => ({
      async returning() {
        // Return the inserted value as a single-row array,
        // matching the drizzle API shape used in storage.ts
        return [{ ...value }];
      },
    }),
  }),
};

export const db =
  process.env.DATABASE_URL && process.env.NODE_ENV === "production"
    ? drizzle(pool as NonNullable<typeof pool>, { schema })
    : (memoryDb as any);
