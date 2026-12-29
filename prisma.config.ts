import { config } from "dotenv";
import { defineConfig } from "prisma/config";

// Prisma's commands don't read .env.local by themselves, so load it here.
config({ path: ".env.local", quiet: true });

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations", seed: "tsx prisma/seed.ts" },
  datasource: {
    // Migrations need the direct connection, not the pooled one. It may be
    // missing: GitHub's checks have no database, and "generate" doesn't use it.
    url: process.env.DATABASE_URL_UNPOOLED,
  },
});
