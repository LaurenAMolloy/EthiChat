"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import questionData from "@/data/questions.json";
import type { Question } from "@/types/question";
import { QuestionCard } from "./QuestionCard";
import { ReviewFinished } from "./ReviewFinished";

const questions: Question[] = questionData;

export function ReviewFlow() {
  // Which question is showing, counting from 0 like an array. One past the
  // last question means the review is finished.
  const [currentIndex, setCurrentIndex] = useState(0);
  const headingRef = useRef<HTMLHeadingElement>(null);

  function goTo(index: number) {
    // flushSync updates the page straight away, so the new heading is there
    // to focus. Focusing it makes screen readers read out the new question.
    flushSync(() => setCurrentIndex(index));
    headingRef.current?.focus();
  }

  if (currentIndex === questions.length) {
    return (
      <ReviewFinished
        headingRef={headingRef}
        onBack={() => goTo(currentIndex - 1)}
      />
    );
  }

  return (
    <QuestionCard
      question={questions[currentIndex]}
      headingRef={headingRef}
      onBack={currentIndex > 0 ? () => goTo(currentIndex - 1) : undefined}
      onNext={() => goTo(currentIndex + 1)}
      isLast={currentIndex === questions.length - 1}
    />
  );
}
