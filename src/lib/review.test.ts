import { describe, expect, it } from "vitest";
import type { Review } from "@/types/review";
import { parseReview } from "./review";

const questionCount = 17;
const review: Review = {
  startedAt: 1,
  toolName: "Example tool",
  purpose: "Feedback on drafts",
  reviewedByRole: "AI review panel",
  answers: { 1: "yes", 2: "no", 3: "unsure" },
  currentIndex: 3,
};

describe("parseReview", () => {
  it("gives back a saved review unchanged", () => {
    const saved = { ...review, hasSeenResult: true };
    expect(parseReview(JSON.stringify(saved), questionCount)).toEqual(saved);
  });

  it.each([0, questionCount])("accepts position %i", (currentIndex) => {
    const saved = { ...review, currentIndex };
    expect(parseReview(JSON.stringify(saved), questionCount)).toEqual(saved);
  });

  it.each(["", "{not json", "null", "[]", '"text"', "{}"])(
    "treats %j as no review",
    (saved) => {
      expect(parseReview(saved, questionCount)).toBeNull();
    },
  );

  it.each([
    ["a position past the end", { currentIndex: questionCount + 1 }],
    ["a position below 0", { currentIndex: -1 }],
    ["a position that isn't whole", { currentIndex: 1.5 }],
    ["missing answers", { answers: undefined }],
    ["an unknown answer", { answers: { 1: "maybe" } }],
    ["a missing tool name", { toolName: undefined }],
  ])("treats a review with %s as no review", (_, changes) => {
    const saved = JSON.stringify({ ...review, ...changes });
    expect(parseReview(saved, questionCount)).toBeNull();
  });
});
