import { describe, expect, it } from "vitest";
import questionData from "@/data/questions.json";
import type { Answer, Answers } from "@/types/answer";
import type { Question } from "@/types/question";
import { getVerdict, isConcern } from "./verdict";

// The real questions, so the tests check the policy as it is used.
const questions: Question[] = questionData;
const redLineIds = questions.filter((q) => q.critical).map((q) => q.id);
const otherIds = questions.filter((q) => !q.critical).map((q) => q.id);

/** Every question answered Yes, apart from any changes passed in. */
function answersWith(changes: Answers = {}): Answers {
  const allYes = Object.fromEntries(
    questions.map((question): [number, Answer] => [question.id, "yes"]),
  );
  return { ...allYes, ...changes };
}

describe("the questions", () => {
  it("has 17 questions, 6 of them red lines", () => {
    expect(questions).toHaveLength(17);
    expect(redLineIds).toEqual([1, 2, 5, 6, 7, 17]);
  });
});

describe("isConcern", () => {
  it.each([
    ["yes", false],
    ["no", true],
    ["unsure", true],
    [undefined, false],
  ] as const)("answer %s gives %s", (answer, expected) => {
    expect(isConcern(questions[0], answer)).toBe(expected);
  });
});

describe("getVerdict", () => {
  it("says incomplete when there are no questions", () => {
    expect(getVerdict([], {})).toBe("incomplete");
  });

  it("says go ahead when every answer is Yes", () => {
    expect(getVerdict(questions, answersWith())).toBe("go-ahead");
  });

  describe("red lines", () => {
    it.each(redLineIds)("says not yet if red line %i is No", (id) => {
      expect(getVerdict(questions, answersWith({ [id]: "no" }))).toBe("not-yet");
    });

    it.each(redLineIds)("says not yet if red line %i is Not sure", (id) => {
      expect(getVerdict(questions, answersWith({ [id]: "unsure" }))).toBe(
        "not-yet",
      );
    });

    it("says not yet for a red line, even with other questions unanswered", () => {
      expect(getVerdict(questions, { [redLineIds[0]]: "no" })).toBe("not-yet");
    });

    it("says incomplete if a red line is skipped", () => {
      const answers = answersWith({ [redLineIds[0]]: undefined });
      expect(getVerdict(questions, answers)).toBe("incomplete");
    });
  });

  describe("unanswered questions", () => {
    it("says incomplete when nothing is answered", () => {
      expect(getVerdict(questions, {})).toBe("incomplete");
    });

    it("says incomplete if one question is skipped", () => {
      const answers = answersWith({ [otherIds[0]]: undefined });
      expect(getVerdict(questions, answers)).toBe("incomplete");
    });

    it("says incomplete, not not-yet, with 3 concerns and one skipped", () => {
      const answers = answersWith({
        [otherIds[0]]: "no",
        [otherIds[1]]: "no",
        [otherIds[2]]: "unsure",
        [otherIds[3]]: undefined,
      });
      expect(getVerdict(questions, answers)).toBe("incomplete");
    });
  });

  describe("counting concerns", () => {
    it.each(["no", "unsure"] as const)(
      "says use with caution for 1 concern (%s)",
      (answer) => {
        expect(
          getVerdict(questions, answersWith({ [otherIds[0]]: answer })),
        ).toBe("use-with-caution");
      },
    );

    it("says use with caution for 2 concerns, counting No and Not sure", () => {
      const answers = answersWith({ [otherIds[0]]: "no", [otherIds[1]]: "unsure" });
      expect(getVerdict(questions, answers)).toBe("use-with-caution");
    });

    it("says not yet for 3 concerns", () => {
      const answers = answersWith({
        [otherIds[0]]: "no",
        [otherIds[1]]: "unsure",
        [otherIds[2]]: "no",
      });
      expect(getVerdict(questions, answers)).toBe("not-yet");
    });
  });
});
