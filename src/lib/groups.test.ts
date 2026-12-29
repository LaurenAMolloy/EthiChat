import { describe, expect, it } from "vitest";
import questionData from "@/data/questions.json";
import type { Question } from "@/types/question";
import {
  countAnswers,
  getGroupStatus,
  getValueName,
  groupQuestions,
} from "./groups";

const questions: Question[] = questionData;

describe("groupQuestions", () => {
  it("makes six groups, in the policy's order, with every question", () => {
    const groups = groupQuestions(questions);
    expect(groups.map((g) => g.questions.length)).toEqual([3, 4, 3, 3, 2, 2]);
    expect(groups.flatMap((g) => g.questions)).toEqual(questions);
  });
});

describe("getValueName", () => {
  it("gives a short name for every group", () => {
    const names = groupQuestions(questions).map((g) => getValueName(g.principle));
    expect(names).toEqual([
      "Human welfare",
      "Privacy and consent",
      "Trust",
      "Accountability",
      "Freedom from bias",
      "Governance check",
    ]);
  });
});

describe("countAnswers", () => {
  it("counts met, concerns, red lines and unanswered", () => {
    // Questions 1 and 2 are red lines; 3 and 4 are not.
    const answers = { 1: "yes", 2: "unsure", 3: "no" } as const;
    expect(countAnswers(questions.slice(0, 4), answers)).toEqual({
      total: 4,
      met: 1,
      concerns: 2,
      redLinesNotMet: 1,
      unanswered: 1,
    });
  });
});

describe("getGroupStatus", () => {
  // Questions 1 and 2 are red lines; 3 is not.
  it.each([
    ["red-line", { 1: "no", 3: "no" }],
    ["concerns", { 1: "yes", 3: "no" }],
    ["unfinished", { 1: "yes", 2: "yes" }],
    ["all-met", { 1: "yes", 2: "yes", 3: "yes" }],
  ] as const)("gives %s, the most serious status", (expected, answers) => {
    const counts = countAnswers(questions.slice(0, 3), answers);
    expect(getGroupStatus(counts)).toBe(expected);
  });
});
