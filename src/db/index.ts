// Database connection. Import `db` only in server code (Server Components, Server Actions,
// route handlers), never in a "use client" file, so the connection string stays on the server.

import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is missing. Copy .env.example to .env.local and add your Neon connection string.");
}

const sql = neon(process.env.DATABASE_URL);
export const db = drizzle({ client: sql, schema });
