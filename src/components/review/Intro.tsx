import { CircleAlert } from "lucide-react";
import questions from "@/data/questions.json";
import { getValueName, groupQuestions } from "@/lib/groups";

// The governance check is a group of questions, but not one of the values.
const values = groupQuestions(questions)
  .map((group) => getValueName(group.principle))
  .filter((name) => name !== "Governance check");

// Counted from the data, so the text stays right if the questions change.
const questionCount = questions.length;
const redLineCount = questions.filter((question) => question.critical).length;

export function Intro() {
  return (
    <section className="lg:pt-6">
      <p className="text-sm font-semibold tracking-wider text-primary uppercase">
        AI tool review
      </p>
      <h1 className="mt-4 text-4xl leading-[1.05] sm:text-[3.5rem]">
        Should our school use this AI tool?
      </h1>
      <p className="mt-6 text-lg leading-[1.65]">
        Answer {questionCount} questions together as a review panel. They follow
        the five human values in our Ethical AI Policy, so every decision grows
        from what our community cares about.
      </p>
      <ul className="mt-7 flex flex-wrap gap-2.5">
        {values.map((value) => (
          <li
            key={value}
            className="rounded-full bg-secondary px-3.5 py-1.5 text-sm text-secondary-foreground"
          >
            {value}
          </li>
        ))}
      </ul>
      <p className="mt-7 flex gap-2 text-[0.9375rem] text-muted-foreground">
        <CircleAlert
          className="mt-0.5 size-[1.125rem] shrink-0 text-no"
          aria-hidden="true"
        />
        {redLineCount} questions are red lines: if one isn&apos;t met, the tool
        can&apos;t be used yet.
      </p>
    </section>
  );
}
