import type { Ref } from "react";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/button";
import { countAnswers, groupQuestions } from "@/lib/groups";
import { getVerdict } from "@/lib/verdict";
import type { Question } from "@/types/question";
import type { Review } from "@/types/review";
import { ValueOverview } from "./ValueOverview";
import { VerdictBanner } from "./VerdictBanner";

const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "long" });

type ResultsScreenProps = {
  review: Review;
  questions: Question[];
  headingRef: Ref<HTMLHeadingElement>;
  onChangeAnswers: () => void;
};

export function ResultsScreen({
  review,
  questions,
  headingRef,
  onChangeAnswers,
}: ResultsScreenProps) {
  const { answers } = review;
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
      <p className="text-sm font-semibold tracking-wider text-primary uppercase">
        Review result
      </p>
      <h1
        ref={headingRef}
        tabIndex={-1}
        className="mt-2 text-4xl wrap-anywhere outline-none sm:text-5xl"
      >
        {review.toolName}
      </h1>
      <p className="mt-3 text-lg wrap-anywhere">{review.purpose}</p>
      <div className="mt-7 space-y-7">
        <VerdictBanner
          verdict={getVerdict(questions, answers)}
          counts={countAnswers(questions, answers)}
        />
        <ValueOverview groups={groupQuestions(questions)} answers={answers} />
        <Button
          type="button"
          variant="outline"
          size="pill"
          className="border-2 border-primary text-primary hover:text-primary"
          onClick={onChangeAnswers}
        >
          Change answers
        </Button>
      </div>
    </PageShell>
  );
}
