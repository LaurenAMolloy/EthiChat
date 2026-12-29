import { Check, Ellipsis, Lightbulb, TriangleAlert } from "lucide-react";
import { LeafIcon } from "@/components/layout/LeafIcon";
import type { countAnswers } from "@/lib/groups";
import { cn } from "@/lib/utils";
import type { Verdict } from "@/types/verdict";

const styles = {
  "go-ahead": {
    title: "Go ahead",
    colour: "bg-yes print:border-yes print:text-yes",
    Icon: Check,
  },
  "use-with-caution": {
    title: "Use with caution",
    colour: "bg-unsure print:border-unsure print:text-unsure",
    Icon: TriangleAlert,
  },
  "not-yet": {
    title: "Not yet",
    colour: "bg-no print:border-no print:text-no",
    Icon: Lightbulb,
  },
  incomplete: {
    title: "Review incomplete",
    colour: "bg-muted-foreground print:border-muted-foreground print:text-muted-foreground",
    Icon: Ellipsis,
  },
};

type Counts = ReturnType<typeof countAnswers>;

/** "1 concern", "2 concerns". */
function count(number: number, word: string) {
  return `${number} ${word}${number === 1 ? "" : "s"}`;
}

function getMessage(verdict: Verdict, counts: Counts) {
  switch (verdict) {
    case "go-ahead":
      return "No concerns found. Record the approval in the AI register.";
    case "use-with-caution":
      return `${count(counts.concerns, "concern")}. Approve only with conditions, and record them in the AI register.`;
    case "incomplete":
      return `${count(counts.unanswered, "question")} still to answer before there is a verdict.`;
    case "not-yet": {
      const reason = counts.redLinesNotMet
        ? `${count(counts.redLinesNotMet, "red line")} not met`
        : count(counts.concerns, "concern");
      const skipped = counts.unanswered
        ? ` ${count(counts.unanswered, "question")} not answered.`
        : "";
      return `${reason}. The tool can't be used until this is resolved. Not yet isn't never: fix it and review the tool again.${skipped}`;
    }
  }
}

type VerdictBannerProps = { verdict: Verdict; counts: Counts };

export function VerdictBanner({ verdict, counts }: VerdictBannerProps) {
  const { title, colour, Icon } = styles[verdict];
  return (
    <section
      aria-labelledby="verdict-heading"
      className={cn(
        "relative isolate flex flex-col gap-4 overflow-hidden rounded-[2rem] p-6 text-white sm:flex-row sm:items-center sm:gap-6 sm:p-9",
        colour,
        // Browsers leave out background colours when printing, which would
        // hide white text. So on paper it is a coloured outline and text.
        "print:break-inside-avoid print:rounded-xl print:border-2 print:bg-transparent print:p-5",
      )}
    >
      <LeafIcon
        className="absolute -top-8 print:hidden -right-4 -z-10 size-48"
        leafClassName="fill-white/10"
        veinClassName="stroke-transparent"
      />
      <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-white/15 print:hidden">
        <Icon className="size-7" aria-hidden="true" />
      </span>
      <div>
        <h2 id="verdict-heading" className="text-3xl text-white print:text-current sm:text-[2.5rem]">
          {title}
        </h2>
        <p className="mt-2 leading-relaxed sm:text-[1.0625rem]">
          {getMessage(verdict, counts)}
        </p>
      </div>
    </section>
  );
}
