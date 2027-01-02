import { Printer } from "lucide-react";
import Link from "next/link";
import type { Ref } from "react";
import { PageShell } from "@/components/layout/PageShell";
import { Button, buttonVariants } from "@/components/ui/button";
import { countAnswers, groupQuestions } from "@/lib/groups";
import { cn } from "@/lib/utils";
import { getVerdict, isConcern } from "@/lib/verdict";
import type { Question } from "@/types/question";
import type { Review } from "@/types/review";
import { AnswersByValue } from "./AnswersByValue";
import { RedLinesNotMet } from "./RedLinesNotMet";
import { UnansweredQuestions } from "./UnansweredQuestions";
import { ValueOverview } from "./ValueOverview";
import { VerdictBanner } from "./VerdictBanner";

const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "long" });

type ResultsScreenProps = {
  review: Review;
  questions: Question[];
  headingRef: Ref<HTMLHeadingElement>;
  onChangeAnswers: () => void;
  onGoToQuestion: (questionId: number) => void;
};

export function ResultsScreen({
  review,
  questions,
  headingRef,
  onChangeAnswers,
  onGoToQuestion,
}: ResultsScreenProps) {
  const { answers } = review;
  const groups = groupQuestions(questions);
  const redLinesNotMet = questions.filter(
    (question) => question.critical && isConcern(question, answers[question.id]),
  );
  const unanswered = questions.filter(
    (question) => answers[question.id] === undefined,
  );

  return (
    <PageShell
      width="medium"
      headerContent={
        <p className="text-[0.9375rem] wrap-anywhere text-muted-foreground">
          Reviewed by: {review.reviewedByRole} ·{" "}
          {dateFormat.format(review.startedAt)}
        </p>
      }
    >
      {/* Both lines are in the heading, so screen readers say this is the
          result, and not only the tool's name. */}
      <h1 ref={headingRef} tabIndex={-1} className="outline-none">
        <span className="block font-sans text-sm font-semibold tracking-wider text-primary uppercase">
          Review result
        </span>{" "}
        <span className="mt-2 block text-4xl wrap-anywhere sm:text-5xl">
          {review.toolName}
        </span>
      </h1>
      <p className="mt-3 text-lg wrap-anywhere">{review.purpose}</p>
      <div className="mt-7 space-y-7">
        <VerdictBanner
          verdict={getVerdict(questions, answers)}
          counts={countAnswers(questions, answers)}
        />
        {redLinesNotMet.length > 0 && (
          <RedLinesNotMet questions={redLinesNotMet} />
        )}
        {unanswered.length > 0 && (
          <UnansweredQuestions
            questions={unanswered}
            onGoToQuestion={onGoToQuestion}
          />
        )}
        <ValueOverview groups={groups} answers={answers} />
        <AnswersByValue groups={groups} answers={answers} />
        <div className="flex flex-wrap justify-between gap-3 print:hidden">
          <Button
            type="button"
            variant="outline"
            size="pill"
            className="border-2 border-primary text-primary hover:text-primary"
            onClick={onChangeAnswers}
          >
            Change answers
          </Button>
          <Button type="button" size="pill" onClick={() => window.print()}>
            <Printer aria-hidden="true" />
            Print result
          </Button>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border pt-7 print:hidden">
          <Link
            href="/"
            aria-describedby="review-another-note"
            className={cn(
              buttonVariants({ variant: "outline", size: "pill" }),
              "border-2 border-primary text-primary hover:text-primary",
            )}
          >
            Review another tool
          </Link>
          <p id="review-another-note" className="text-muted-foreground">
            Print this result first if you want to keep it.
          </p>
        </div>
      </div>
    </PageShell>
  );
}
