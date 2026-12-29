// Adds one made-up school, review and register entry, for trying things out.
// Run it with "npx prisma db seed", on the development database only.

import questions from "@/data/questions.json";
import { prisma } from "@/lib/prisma";
import { getVerdict } from "@/lib/verdict";
import type { Answers } from "@/types/answer";

// Fixed ids, so running this again updates the example instead of copying it.
const schoolId = "example-school";
const reviewId = "example-review";
const registerEntryId = "example-register-entry";

const toolName = "Example Story Helper";
const purpose = "Gives students ideas for starting a story.";

// Yes to everything, except two questions that aren't red lines.
const answers: Answers = {
  ...Object.fromEntries(questions.map((question) => [question.id, "yes"])),
  9: "unsure", // checking the AI's answers
  10: "no", // teacher training
};

async function main() {
  // The verdict comes from the app's own rules, so the example can't disagree.
  const verdict = getVerdict(questions, answers);
  if (verdict !== "use-with-caution") {
    throw new Error(`Expected "use-with-caution" but got "${verdict}".`);
  }

  // "upsert" means update it if it exists, or insert it if it doesn't.
  const school = { name: "Example School" };
  await prisma.school.upsert({
    where: { id: schoolId },
    create: { id: schoolId, ...school },
    update: school,
  });

  const review = {
    schoolId,
    toolName,
    purpose,
    reviewedByRole: "AI review panel",
    questionSetVersion: 1,
    answers,
    verdict: "USE_WITH_CAUTION",
  } as const;
  await prisma.review.upsert({
    where: { id: reviewId },
    create: { id: reviewId, ...review },
    update: review,
  });

  const registerEntry = {
    schoolId,
    reviewId,
    toolName,
    purpose,
    publicSummary:
      "Students can use this tool to find ideas for a story. They write the story themselves. A teacher is always there to help.",
    ownerRole: "AI lead",
    yearGroups: "Years 7 to 9",
    status: "APPROVED_WITH_CONDITIONS",
    conditions:
      "Teachers have training before using it. Students check the AI's ideas and say when AI helped.",
    dateReviewed: new Date("2026-12-29"),
    nextReviewDate: new Date("2027-12-29"),
  } as const;
  await prisma.registerEntry.upsert({
    where: { id: registerEntryId },
    create: { id: registerEntryId, ...registerEntry },
    update: registerEntry,
  });

  // Read it back from the database, to prove it was saved.
  const saved = await prisma.registerEntry.findUniqueOrThrow({
    where: { id: registerEntryId },
    include: { school: true, review: true },
  });
  console.info(`School: ${saved.school.name}`);
  console.info(`Tool: ${saved.toolName}`);
  console.info(`Verdict: ${saved.review.verdict}`);
  console.info(`Status: ${saved.status}`);
  console.info(
    `Next review: ${saved.nextReviewDate.toISOString().slice(0, 10)}`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
