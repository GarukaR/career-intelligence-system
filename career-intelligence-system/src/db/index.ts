import "server-only";

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "./schema";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("DATABASE_URL is not set");
}

// Using a single connection pool is fine for a small MVP.
// In serverless environments you may tune this later.
const client = postgres(databaseUrl, { max: 5 });

export const db = drizzle(client, { schema });
export type Db = typeof db;

