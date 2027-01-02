import { useState, type Ref } from "react";
import { Panel } from "@/components/layout/Panel";
import { Button } from "@/components/ui/button";
import { isConcern } from "@/lib/verdict";
import type { Answer } from "@/types/answer";
import type { Question } from "@/types/question";
import { AdviceBox } from "./AdviceBox";
import { AnswerButtons } from "./AnswerButtons";

type QuestionCardProps = {
  question: Question;
  /** Undefined until the question is answered. */
  answer?: Answer;
  onAnswer: (answer: Answer) => void;
  headingRef: Ref<HTMLHeadingElement>;
  /** Left out on the first question, where there is nothing to go back to. */
  onBack?: () => void;
  onNext: () => void;
  isLast: boolean;
  /** Only passed in once the panel has seen the result. */
  onBackToResult?: () => void;
};

export function QuestionCard({
  question,
  answer,
  onAnswer,
  headingRef,
  onBack,
  onNext,
  isLast,
  onBackToResult,
}: QuestionCardProps) {
  // Starts open if you come back to a question that raised a concern.
  const [isAdviceOpen, setIsAdviceOpen] = useState(
    isConcern(question, answer),
  );

  function handleAnswer(newAnswer: Answer) {
    onAnswer(newAnswer);
    // Open the advice for a concern. A safe answer leaves it as it is, so it
    // never disappears while someone is reading it.
    if (isConcern(question, newAnswer)) {
      setIsAdviceOpen(true);
    }
  }

  return (
    <Panel aria-labelledby="question-heading">
      <div
        id="question-tags"
        className="flex flex-wrap gap-2.5 text-sm font-semibold"
      >
        <span className="rounded-full bg-secondary px-3.5 py-1.5 text-secondary-foreground">
          {question.principle}
        </span>
        {question.critical && (
          <span className="rounded-full bg-no-bg px-3.5 py-1.5 text-no">
            Red line
          </span>
        )}
      </div>
      <h1
        id="question-heading"
        // The tags come before the heading, so screen readers would skip them
        // when focus moves here. This reads them out after the question.
        aria-describedby="question-tags"
        ref={headingRef}
        // Lets our code move focus here, without adding a Tab stop.
        tabIndex={-1}
        className="mt-6 text-[1.625rem] leading-tight outline-none sm:text-4xl sm:leading-[1.2]"
      >
        {question.question}
      </h1>
      <AnswerButtons
        questionId={question.id}
        answer={answer}
        onAnswer={handleAnswer}
      />
      <AdviceBox
        advice={question.advice}
        isOpen={isAdviceOpen}
        onToggle={() => setIsAdviceOpen(!isAdviceOpen)}
      />
      <div className="mt-8 flex flex-wrap justify-between gap-3 border-t pt-6">
        {onBack && (
          <Button
            type="button"
            variant="outline"
            size="pill"
            className="border-2 border-primary text-primary hover:text-primary"
            onClick={onBack}
          >
            Back
          </Button>
        )}
        <div className="ml-auto flex flex-wrap justify-end gap-3">
          {/* The last question's main button already goes to the result. */}
          {onBackToResult && !isLast && (
            <Button
              type="button"
              variant="outline"
              size="pill"
              className="border-2 border-primary text-primary hover:text-primary"
              onClick={onBackToResult}
            >
              Back to result
            </Button>
          )}
          <Button type="button" size="pill" onClick={onNext}>
            {isLast ? "See result" : "Next question"}
          </Button>
        </div>
      </div>
    </Panel>
  );
}
