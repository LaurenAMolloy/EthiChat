import { afterEach, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
});

it("gives a clear error when the database address is missing", async () => {
  vi.stubEnv("DATABASE_URL", "");
  // Imported here, not at the top, because the file connects as it loads.
  await expect(import("./prisma")).rejects.toThrow("DATABASE_URL is not set");
});
