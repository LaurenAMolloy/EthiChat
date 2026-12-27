// Database tables for the AI register (Neon Postgres, via Drizzle ORM).
// A table here is like a JS object shape that Postgres stores as rows.
// GDPR by design: nothing in this file stores student data or people's names. Reviewers are recorded by ROLE only.

import { pgTable, pgEnum, serial, text, date, timestamp, jsonb } from "drizzle-orm/pg-core";

export const verdictEnum = pgEnum("verdict", ["green", "yellow", "red", "incomplete"]);

export const statusEnum = pgEnum("status", [
  "approved",
  "approved_with_conditions",
  "not_yet",
  "review_overdue",
]);

export const registerEntries = pgTable("register_entries", {
  id: serial("id").primaryKey(),

  // Public card (parent-facing)
  tool: text("tool").notNull(),
  purpose: text("purpose").notNull(),
  publicSummary: text("public_summary"), // plain-language explanation for families
  ownerRole: text("owner_role").notNull(), // e.g. "AI lead", never a person's name
  yearGroups: text("year_groups").notNull(), // e.g. "Years 7-9"
  status: statusEnum("status").notNull(),
  conditions: text("conditions"),
  dateReviewed: date("date_reviewed").notNull(),
  nextReviewDate: date("next_review_date").notNull(),

  // Panel view (full detail)
  verdict: verdictEnum("verdict").notNull(),
  reviewedByRole: text("reviewed_by_role").notNull(), // e.g. "AI review panel"
  answers: jsonb("answers").$type<Record<number, "yes" | "no" | "unsure">>().notNull(),
  vendorTermsNote: text("vendor_terms_note"), // terms version checked; a change triggers early review

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type RegisterEntry = typeof registerEntries.$inferSelect;
export type NewRegisterEntry = typeof registerEntries.$inferInsert;
