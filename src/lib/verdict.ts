import type { Answer, Answers } from "@/types/answer";
import type { Question } from "@/types/question";
import type { Verdict } from "@/types/verdict";

// Three or more concerns mean "Not yet", even with every red line met.
const maxConcernsForCaution = 2;

/** True for No or Not sure. A skipped question isn't a concern, just unanswered. */
export function isConcern(question: Question, answer?: Answer): boolean {
  return answer !== undefined && answer !== question.safe_answer;
}

/**
 * Turns a review's answers into a verdict. The order of the rules matters: a
 * red line that isn't met is "Not yet", even if other questions are unanswered.
 */
export function getVerdict(questions: Question[], answers: Answers): Verdict {
  const concerns = questions.filter((question) =>
    isConcern(question, answers[question.id]),
  );

  if (concerns.some((question) => question.critical)) {
    return "not-yet";
  }
  // No questions means nothing has been checked, so it can't be "Go ahead".
  if (
    questions.length === 0 ||
    questions.some((question) => answers[question.id] === undefined)
  ) {
    return "incomplete";
  }
  if (concerns.length === 0) {
    return "go-ahead";
  }
  return concerns.length <= maxConcernsForCaution
    ? "use-with-caution"
    : "not-yet";
}
