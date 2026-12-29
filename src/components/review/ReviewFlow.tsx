"use client";

import { useRef } from "react";
import { flushSync } from "react-dom";
import { PageShell } from "@/components/layout/PageShell";
import { ResultsScreen } from "@/components/results/ResultsScreen";
import questionData from "@/data/questions.json";
import { saveReview, useReview } from "@/hooks/useReview";
import { groupQuestions } from "@/lib/groups";
import type { Answer } from "@/types/answer";
import type { Question } from "@/types/question";
import type { Review } from "@/types/review";
import { NoReview } from "./NoReview";
import { ProgressBar } from "./ProgressBar";
import { QuestionCard } from "./QuestionCard";
import { QuestionLeaves } from "./QuestionLeaves";

const questions: Question[] = questionData;
const groupNames = groupQuestions(questions).map((group) => group.principle);

export function ReviewFlow() {
  const review = useReview();
  const headingRef = useRef<HTMLHeadingElement>(null);

  // "undefined" lasts for a moment while the page loads, so show no message.
  if (!review) {
    return (
      <PageShell width="narrow" sunriseLeft decoration={<QuestionLeaves />}>
        {review === null && <NoReview />}
      </PageShell>
    );
  }

  const { answers, currentIndex } = review;
  // Derived state: worked out from the review each time, so it can't get out
  // of step.
  const answeredCount = Object.keys(answers).length;

  function goTo(review: Review, index: number) {
    // flushSync updates the page straight away, so the new heading is there
    // to focus. Focusing it makes screen readers read out the new question.
    flushSync(() =>
      saveReview({
        ...review,
        currentIndex: index,
        hasSeenResult: review.hasSeenResult || index === questions.length,
      }),
    );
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

  if (currentIndex === questions.length) {
    return (
      <ResultsScreen
        review={review}
        questions={questions}
        headingRef={headingRef}
        onChangeAnswers={() => goTo(review, 0)}
        onGoToQuestion={(id) =>
          goTo(
            review,
            questions.findIndex((question) => question.id === id),
          )
        }
      />
    );
  }

  const question = questions[currentIndex];

  return (
    <PageShell
      width="narrow"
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
          Question {currentIndex + 1} of {questions.length} · {answeredCount}{" "}
          answered
        </p>
      }
    >
      <ProgressBar
        answeredCount={answeredCount}
        questionCount={questions.length}
        groups={groupNames}
        currentGroup={question.principle}
      />
      <QuestionCard
        // A new key gives each question a fresh card, so advice left open on
        // one question doesn't stay open on the next, or in a new review.
        key={`${review.startedAt}-${question.id}`}
        question={question}
        answer={answers[question.id]}
        onAnswer={(answer) => saveAnswer(review, question.id, answer)}
        headingRef={headingRef}
        onBack={
          currentIndex > 0 ? () => goTo(review, currentIndex - 1) : undefined
        }
        onNext={() => goTo(review, currentIndex + 1)}
        isLast={currentIndex === questions.length - 1}
        onBackToResult={
          review.hasSeenResult
            ? () => goTo(review, questions.length)
            : undefined
        }
      />
    </PageShell>
  );
}
