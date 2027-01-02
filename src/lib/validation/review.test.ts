import { describe, expect, it } from "vitest";
import { z } from "zod";
import { startReviewSchema, type StartReviewInput } from "./review";

const validInput: StartReviewInput = {
  toolName: "Example tool",
  purpose: "Feedback on drafts",
  reviewedByRole: "AI review panel",
};

/** The error messages for each field, or an empty object if all is well. */
function getErrors(input: unknown) {
  const result = startReviewSchema.safeParse(input);
  return result.success ? {} : z.flattenError(result.error).fieldErrors;
}

describe("startReviewSchema", () => {
  it("accepts a form filled in correctly", () => {
    expect(startReviewSchema.parse(validInput)).toEqual(validInput);
  });

  it("gives an error for every field that is wrong, not just the first", () => {
    const errors = getErrors({ toolName: "", purpose: "", reviewedByRole: "" });
    expect(Object.keys(errors)).toEqual([
      "toolName",
      "purpose",
      "reviewedByRole",
    ]);
  });
});

// The same checks for each field, with its own limit and messages.
describe.each([
  {
    field: "toolName",
    limit: 100,
    emptyMessage: "Enter the tool's name",
    tooLongMessage: "Use 100 characters or fewer",
  },
  {
    field: "purpose",
    limit: 500,
    emptyMessage: "Say what the tool will be used for",
    tooLongMessage: "Use 500 characters or fewer",
  },
  {
    field: "reviewedByRole",
    limit: 60,
    emptyMessage: "Enter your role, for example AI review panel",
    tooLongMessage: "Use 60 characters or fewer",
  },
])("$field", ({ field, limit, emptyMessage, tooLongMessage }) => {
  it.each([
    ["empty", ""],
    ["only spaces", "   "],
  ])("is rejected when it is %s", (_, value) => {
    expect(getErrors({ ...validInput, [field]: value })).toEqual({
      [field]: [emptyMessage],
    });
  });

  it("is accepted at its limit, not counting spaces at each end", () => {
    const text = "a".repeat(limit);
    expect(
      startReviewSchema.parse({ ...validInput, [field]: `  ${text}  ` }),
    ).toEqual({ ...validInput, [field]: text });
  });

  it("is rejected one character over its limit", () => {
    const value = "a".repeat(limit + 1);
    expect(getErrors({ ...validInput, [field]: value })).toEqual({
      [field]: [tooLongMessage],
    });
  });
});
