import type { Answers } from "./answer";

/** A review in progress: the start form's details, plus the answers so far. */
export type Review = {
  /** When the review started. Tells one review apart from the next. */
  startedAt: number;
  toolName: string;
  purpose: string;
  reviewedByRole: string;
  answers: Answers;
  /**
   * Which question is showing, counting from 0 like an array. One past the
   * last question means the review is finished.
   */
  currentIndex: number;
};
