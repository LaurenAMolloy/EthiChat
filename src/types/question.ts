/** One question from `src/data/questions.json`. */
export type Question = {
  id: number;
  principle: string;
  question: string;
  safe_answer: string;
  advice: string;
  /** True for red lines: if one isn't met, the tool can't be used yet. */
  critical: boolean;
};
