import { Panel } from "@/components/layout/Panel";
import type { Question } from "@/types/question";

type UnansweredQuestionsProps = {
  questions: Question[];
  onGoToQuestion: (questionId: number) => void;
};

export function UnansweredQuestions({
  questions,
  onGoToQuestion,
}: UnansweredQuestionsProps) {
  return (
    <Panel aria-labelledby="unanswered-heading" className="shadow-none">
      <h2 id="unanswered-heading" className="text-2xl">
        Still to answer
      </h2>
      <ul className="mt-3 space-y-1">
        {questions.map((question) => (
          <li key={question.id}>
            <button
              type="button"
              className="min-h-11 cursor-pointer rounded-sm py-1 text-left text-primary underline underline-offset-4 hover:no-underline print:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring print:min-h-0 print:no-underline"
              onClick={() => onGoToQuestion(question.id)}
            >
              {question.question}
            </button>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
