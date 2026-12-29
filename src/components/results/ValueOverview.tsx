import { Panel } from "@/components/layout/Panel";
import { countAnswers, getValueName, type QuestionGroup } from "@/lib/groups";
import { cn } from "@/lib/utils";
import type { Answers } from "@/types/answer";

type Counts = ReturnType<typeof countAnswers>;

/** The most serious thing to say about a group, with its colour. */
function getStatus({ redLinesNotMet, concerns, unanswered }: Counts) {
  if (redLinesNotMet > 0) {
    return { text: "Red line not met", colour: "bg-no-bg text-no" };
  }
  if (concerns > 0) {
    return { text: "Some concerns", colour: "bg-unsure-bg text-unsure" };
  }
  if (unanswered > 0) {
    return { text: "Not finished", colour: "bg-muted text-muted-foreground" };
  }
  return { text: "All met", colour: "bg-yes-bg text-yes" };
}

type ValueOverviewProps = { groups: QuestionGroup[]; answers: Answers };

/** How the tool does on each value, even when a red line decides the verdict. */
export function ValueOverview({ groups, answers }: ValueOverviewProps) {
  return (
    <Panel aria-labelledby="overview-heading">
      <h2 id="overview-heading" className="text-2xl">
        Overview by value
      </h2>
      <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
        {groups.map(({ principle, questions }) => {
          const counts = countAnswers(questions, answers);
          const status = getStatus(counts);
          return (
            <li
              key={principle}
              className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t py-3.5 print:break-inside-avoid"
            >
              <div>
                <p className="font-semibold text-ink">{getValueName(principle)}</p>
                <p className="text-sm text-muted-foreground">
                  {counts.met} of {counts.total} met
                </p>
              </div>
              <span
                className={cn(
                  "rounded-full print:border print:border-current px-3 py-1 text-sm font-semibold",
                  status.colour,
                )}
              >
                {status.text}
              </span>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}
