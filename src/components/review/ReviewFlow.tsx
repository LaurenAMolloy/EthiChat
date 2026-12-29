"use client";

import { useRef } from "react";
import { flushSync } from "react-dom";
import { PageShell } from "@/components/layout/PageShell";
import questionData from "@/data/questions.json";
import { saveReview, useReview } from "@/hooks/useReview";
import type { Answer } from "@/types/answer";
import type { Question } from "@/types/question";
import type { Review } from "@/types/review";
import { NoReview } from "./NoReview";
import { ProgressBar } from "./ProgressBar";
import { QuestionCard } from "./QuestionCard";
import { QuestionLeaves } from "./QuestionLeaves";
import { ReviewFinished } from "./ReviewFinished";

const questions: Question[] = questionData;
// A Set drops repeats, which leaves each group name once, in order.
const groups = [...new Set(questions.map((question) => question.principle))];

export function ReviewFlow() {
  const review = useReview();
  const headingRef = useRef<HTMLHeadingElement>(null);

  // "undefined" lasts for a moment while the page loads, so show no message.
  if (!review) {
    return (
      <PageShell narrow sunriseLeft decoration={<QuestionLeaves />}>
        {review === null && <NoReview />}
      </PageShell>
    );
  }

  const { answers, currentIndex } = review;
  // Derived state: worked out from the review each time, so it can't get out
  // of step.
  const isFinished = currentIndex === questions.length;
  const question = isFinished ? undefined : questions[currentIndex];
  const answeredCount = Object.keys(answers).length;

  function goTo(review: Review, index: number) {
    // flushSync updates the page straight away, so the new heading is there
    // to focus. Focusing it makes screen readers read out the new question.
    flushSync(() => saveReview({ ...review, currentIndex: index }));
    headingRef.current?.focus();
  }

  function saveAnswer(review: Review, questionId: number, answer: Answer) {
    // Make a new object instead of changing the old one: React only redraws
    // the page when it is given something new.
    saveReview({
      ...review,
      answers: { ...review.answers, [questionId]: answer },
    });
  }

  return (
    <PageShell
      narrow
      sunriseLeft
      decoration={<QuestionLeaves />}
      headerTitle={
        <p className="min-w-0 text-[0.9375rem] wrap-anywhere text-muted-foreground">
          Reviewing:{" "}
          <strong className="font-semibold text-ink">{review.toolName}</strong>
        </p>
      }
      headerContent={
        <p className="text-[0.9375rem] text-muted-foreground">
          {question
            ? `Question ${currentIndex + 1} of ${questions.length} · ${answeredCount} answered`
            : `${answeredCount} of ${questions.length} answered`}
        </p>
      }
    >
      <ProgressBar
        answeredCount={answeredCount}
        questionCount={questions.length}
        groups={groups}
        currentGroup={question?.principle}
      />
      {question ? (
        <QuestionCard
          // A new key gives each question a fresh card, so advice left open on
          // one question doesn't stay open on the next, or in a new review.
          key={`${review.startedAt}-${question.id}`}
          question={question}
          answer={answers[question.id]}
          onAnswer={(answer) => saveAnswer(review, question.id, answer)}
          headingRef={headingRef}
          onBack={currentIndex > 0 ? () => goTo(review, currentIndex - 1) : undefined}
          onNext={() => goTo(review, currentIndex + 1)}
          isLast={currentIndex === questions.length - 1}
        />
      ) : (
        <ReviewFinished
          headingRef={headingRef}
          onBack={() => goTo(review, currentIndex - 1)}
        />
      )}
    </PageShell>
  );
}
