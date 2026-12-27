// Verdict logic, ported from the Python/Colab version of EthiChat.
// Rules, in order:
// 1. Any critical (red line) question answered "no" or "unsure" -> "Not yet"
// 2. Any question left unanswered -> "Review incomplete"
// 3. Otherwise count concerns ("no" or "unsure"):
//    0 = Go ahead, 1-2 = Use with caution, 3+ = Not yet

import questionData from "@/data/questions.json";

export type Answer = "yes" | "no" | "unsure";

export type Question = {
  id: number;
  principle: string;
  question: string;
  safe_answer: Answer;
  advice: string;
  critical: boolean;
};

export const questions: Question[] = questionData as Question[];

// Like a JS object { 1: "yes", 2: "no" }: question id -> answer
export type Answers = Record<number, Answer | undefined>;

export type VerdictLevel = "green" | "yellow" | "red" | "incomplete";

export type Verdict = {
  level: VerdictLevel;
  label: string;
  explanation: string;
  redLines: Question[]; // critical questions not answered safely
  concerns: Question[]; // all questions not answered safely
  unanswered: Question[];
};

export function isConcern(q: Question, answer: Answer | undefined): boolean {
  return answer !== undefined && answer !== q.safe_answer;
}

export function getVerdict(answers: Answers): Verdict {
  const redLines = questions.filter(
    (q) => q.critical && isConcern(q, answers[q.id])
  );
  const unanswered = questions.filter((q) => answers[q.id] === undefined);
  const concerns = questions.filter((q) => isConcern(q, answers[q.id]));

  // Rule 1: red lines come first, even if the review isn't finished
  if (redLines.length > 0) {
    return {
      level: "red",
      label: "Not yet",
      explanation: `${redLines.length} red line${redLines.length > 1 ? "s" : ""} not met. The tool can't be used until ${redLines.length > 1 ? "these are" : "this is"} resolved.`,
      redLines, concerns, unanswered,
    };
  }

  // Rule 2: every question needs an answer
  if (unanswered.length > 0) {
    return {
      level: "incomplete",
      label: "Review incomplete",
      explanation: `${unanswered.length} question${unanswered.length > 1 ? "s" : ""} still to answer.`,
      redLines, concerns, unanswered,
    };
  }

  // Rule 3: count concerns
  if (concerns.length === 0) {
    return {
      level: "green", label: "Go ahead",
      explanation: "No concerns. Record the approval in the AI register.",
      redLines, concerns, unanswered,
    };
  }
  if (concerns.length <= 2) {
    return {
      level: "yellow", label: "Use with caution",
      explanation: `${concerns.length} concern${concerns.length > 1 ? "s" : ""}. Approve only with conditions that address ${concerns.length > 1 ? "them" : "it"}.`,
      redLines, concerns, unanswered,
    };
  }
  return {
    level: "red", label: "Not yet",
    explanation: `${concerns.length} concerns. Resolve them and review the tool again.`,
    redLines, concerns, unanswered,
  };
}
