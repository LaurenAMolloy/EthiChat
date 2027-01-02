import { z } from "zod";

/**
 * The rules for the "Start a review" form. Spaces at each end are trimmed
 * first, so a field of only spaces counts as empty.
 */
export const startReviewSchema = z.object({
  toolName: z
    .string()
    .trim()
    .min(1, "Enter the tool's name")
    .max(100, "Use 100 characters or fewer"),
  purpose: z
    .string()
    .trim()
    .min(1, "Say what the tool will be used for")
    .max(500, "Use 500 characters or fewer"),
  reviewedByRole: z
    .string()
    .trim()
    .min(1, "Enter your role, for example AI review panel")
    .max(60, "Use 60 characters or fewer"),
});

/** Worked out from the schema, so the type and the rules can't drift apart. */
export type StartReviewInput = z.infer<typeof startReviewSchema>;
