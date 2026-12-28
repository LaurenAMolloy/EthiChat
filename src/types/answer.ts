export type Answer = "yes" | "no" | "unsure";

/**
 * Answers stored by question id, e.g. `{ 1: "yes", 2: "no" }`. "Partial"
 * because a question has no entry until it is answered.
 */
export type Answers = Partial<Record<number, Answer>>;
