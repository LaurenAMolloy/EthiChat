import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "@/generated/prisma/client";

// Server code only: never import this file in a "use client" component.

function createClient() {
  const adapter = new PrismaNeon({
    connectionString: process.env.DATABASE_URL,
  });
  return new PrismaClient({ adapter });
}

// In development, Next.js reloads files after every edit. Keeping the client
// on globalThis (like `window`, but on the server) reuses one connection
// instead of opening a new one each time.
const globalForPrisma = globalThis as typeof globalThis & {
  prisma?: ReturnType<typeof createClient>;
};

export const prisma = globalForPrisma.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
