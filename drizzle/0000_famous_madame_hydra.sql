CREATE TYPE "public"."status" AS ENUM('approved', 'approved_with_conditions', 'not_yet', 'review_overdue');--> statement-breakpoint
CREATE TYPE "public"."verdict" AS ENUM('green', 'yellow', 'red', 'incomplete');--> statement-breakpoint
CREATE TABLE "register_entries" (
	"id" serial PRIMARY KEY NOT NULL,
	"tool" text NOT NULL,
	"purpose" text NOT NULL,
	"public_summary" text,
	"owner_role" text NOT NULL,
	"year_groups" text NOT NULL,
	"status" "status" NOT NULL,
	"conditions" text,
	"date_reviewed" date NOT NULL,
	"next_review_date" date NOT NULL,
	"verdict" "verdict" NOT NULL,
	"reviewed_by_role" text NOT NULL,
	"answers" jsonb NOT NULL,
	"vendor_terms_note" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
