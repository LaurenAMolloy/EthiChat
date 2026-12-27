// Tests for the verdict rules. Run with: npm test
// These match the test cases from the Python/Colab version.
import { describe, it, expect } from "vitest";
import { getVerdict, questions, type Answers } from "./verdict";

const allYes = (): Answers => Object.fromEntries(questions.map((q) => [q.id, "yes"]));
const critical = questions.filter((q) => q.critical);
const nonCritical = questions.filter((q) => !q.critical);

describe("question data", () => {
  it("has 17 questions with 6 red lines", () => {
    expect(questions).toHaveLength(17);
    expect(critical.map((q) => q.id)).toEqual([1, 2, 5, 6, 7, 17]);
  });
});

describe("getVerdict", () => {
  it("all yes -> Go ahead", () => {
    expect(getVerdict(allYes()).label).toBe("Go ahead");
  });

  it("one red line 'no' -> Not yet, even with everything else yes", () => {
    const a = { ...allYes(), [critical[0].id]: "no" as const };
    const v = getVerdict(a);
    expect(v.level).toBe("red");
    expect(v.redLines).toHaveLength(1);
  });

  it("red line 'unsure' counts as a red line", () => {
    const a = { ...allYes(), [critical[1].id]: "unsure" as const };
    expect(getVerdict(a).label).toBe("Not yet");
  });

  it("red line beats an incomplete review", () => {
    expect(getVerdict({ [critical[0].id]: "no" }).label).toBe("Not yet");
  });

  it("unanswered questions -> Review incomplete", () => {
    const a = allYes();
    delete a[nonCritical[0].id];
    expect(getVerdict(a).label).toBe("Review incomplete");
  });

  it("1-2 non-critical concerns -> Use with caution", () => {
    const one = { ...allYes(), [nonCritical[0].id]: "no" as const };
    const two = { ...one, [nonCritical[1].id]: "unsure" as const };
    expect(getVerdict(one).label).toBe("Use with caution");
    expect(getVerdict(two).label).toBe("Use with caution");
  });

  it("3+ non-critical concerns -> Not yet", () => {
    const a = { ...allYes() };
    nonCritical.slice(0, 3).forEach((q) => (a[q.id] = "no"));
    expect(getVerdict(a).label).toBe("Not yet");
  });
});
