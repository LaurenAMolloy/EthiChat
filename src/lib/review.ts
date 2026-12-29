import type { Review } from "@/types/review";

const validAnswers: unknown[] = ["yes", "no", "unsure"];

/** Narrows an unknown value to an object, so its fields can be looked at. */
function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * "value is Review" tells TypeScript that if this gives back true, the value
 * can safely be used as a Review.
 */
function isReview(value: unknown, questionCount: number): value is Review {
  return (
    isObject(value) &&
    typeof value.startedAt === "number" &&
    typeof value.toolName === "string" &&
    typeof value.purpose === "string" &&
    typeof value.reviewedByRole === "string" &&
    isObject(value.answers) &&
    Object.values(value.answers).every((a) => validAnswers.includes(a)) &&
    // One past the last question is allowed: it means the review is finished.
    Number.isInteger(value.currentIndex) &&
    Number(value.currentIndex) >= 0 &&
    Number(value.currentIndex) <= questionCount
  );
}

/**
 * Turns saved text back into a review. Gives back `null` if the text is
 * damaged, or doesn't fit the questions the app has now.
 */
export function parseReview(
  saved: string,
  questionCount: number,
): Review | null {
  try {
    const value: unknown = JSON.parse(saved);
    return isReview(value, questionCount) ? value : null;
  } catch {
    return null;
  }
}
