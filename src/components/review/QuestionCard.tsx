import type { Ref } from "react";
import { Panel } from "@/components/layout/Panel";
import { Button } from "@/components/ui/button";
import type { Question } from "@/types/question";

type QuestionCardProps = {
  question: Question;
  headingRef: Ref<HTMLHeadingElement>;
  /** Left out on the first question, where there is nothing to go back to. */
  onBack?: () => void;
  onNext: () => void;
  isLast: boolean;
};

export function QuestionCard({
  question,
  headingRef,
  onBack,
  onNext,
  isLast,
}: QuestionCardProps) {
  return (
    <Panel aria-labelledby="question-heading">
      <div className="flex flex-wrap gap-2.5 text-sm font-semibold">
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
        ref={headingRef}
        // Lets our code move focus here, without adding a Tab stop.
        tabIndex={-1}
        className="mt-6 text-[1.625rem] leading-tight outline-none sm:text-4xl sm:leading-[1.2]"
      >
        {question.question}
      </h1>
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
        <Button type="button" size="pill" className="ml-auto" onClick={onNext}>
          {isLast ? "Finish" : "Next question"}
        </Button>
      </div>
    </Panel>
  );
}
