import type { Answers } from "@/types/answer";
import type { Question } from "@/types/question";
import { isConcern } from "./verdict";

export type QuestionGroup = { principle: string; questions: Question[] };

/** Puts the questions into their value groups, keeping their order. */
export function groupQuestions(questions: Question[]): QuestionGroup[] {
  const groups: QuestionGroup[] = [];
  for (const question of questions) {
    const group = groups.find((g) => g.principle === question.principle);
    if (group) {
      group.questions.push(question);
    } else {
      groups.push({ principle: question.principle, questions: [question] });
    }
  }
  return groups;
}

/** "1. Human welfare: Safety first" becomes "Human welfare". */
export function getValueName(principle: string): string {
  return principle.replace(/^\d+\.\s*/, "").split(":")[0];
}

/** Counts how a set of questions was answered. */
export function countAnswers(questions: Question[], answers: Answers) {
  const concerns = questions.filter((q) => isConcern(q, answers[q.id]));
  const unanswered = questions.filter((q) => answers[q.id] === undefined);
  return {
    total: questions.length,
    met: questions.length - concerns.length - unanswered.length,
    concerns: concerns.length,
    redLinesNotMet: concerns.filter((q) => q.critical).length,
    unanswered: unanswered.length,
  };
}

export type GroupStatus = "red-line" | "concerns" | "unfinished" | "all-met";

/** The most serious thing to say about a group of questions. */
export function getGroupStatus({
  redLinesNotMet,
  concerns,
  unanswered,
}: ReturnType<typeof countAnswers>): GroupStatus {
  if (redLinesNotMet > 0) {
    return "red-line";
  }
  if (concerns > 0) {
    return "concerns";
  }
  return unanswered > 0 ? "unfinished" : "all-met";
}
