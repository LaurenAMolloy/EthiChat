"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { PageShell } from "@/components/layout/PageShell";
import questionData from "@/data/questions.json";
import type { Answer, Answers } from "@/types/answer";
import type { Question } from "@/types/question";
import { ProgressBar } from "./ProgressBar";
import { QuestionCard } from "./QuestionCard";
import { ReviewFinished } from "./ReviewFinished";

const questions: Question[] = questionData;
// A Set drops repeats, which leaves each group name once, in order.
const groups = [...new Set(questions.map((question) => question.principle))];

export function ReviewFlow() {
  // Which question is showing, counting from 0 like an array. One past the
  // last question means the review is finished.
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Worked out from the state above each time, so they can't get out of step.
  const isFinished = currentIndex === questions.length;
  const question = isFinished ? undefined : questions[currentIndex];
  const answeredCount = Object.keys(answers).length;

  function goTo(index: number) {
    // flushSync updates the page straight away, so the new heading is there
    // to focus. Focusing it makes screen readers read out the new question.
    flushSync(() => setCurrentIndex(index));
    headingRef.current?.focus();
  }

  function saveAnswer(questionId: number, answer: Answer) {
    // Make a new object instead of changing the old one: React only redraws
    // the page when it is given something new.
    setAnswers((previous) => ({ ...previous, [questionId]: answer }));
  }

  return (
    <PageShell
      narrow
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
          // one question doesn't stay open on the next.
          key={question.id}
          question={question}
          answer={answers[question.id]}
          onAnswer={(answer) => saveAnswer(question.id, answer)}
          headingRef={headingRef}
          onBack={currentIndex > 0 ? () => goTo(currentIndex - 1) : undefined}
          onNext={() => goTo(currentIndex + 1)}
          isLast={currentIndex === questions.length - 1}
        />
      ) : (
        <ReviewFinished
          headingRef={headingRef}
          onBack={() => goTo(currentIndex - 1)}
        />
      )}
    </PageShell>
  );
}
