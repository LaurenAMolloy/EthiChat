import { cn } from "@/lib/utils";

// Shorter names, so all six fit on one line. The full names come from
// questions.json.
const shortNames: Record<string, string> = {
  "1. Human welfare: Safety first": "Human welfare",
  "2. Privacy and consent": "Privacy",
  "3. Trust": "Trust",
  "4. Accountability": "Accountability",
  "5. Freedom from bias": "Bias",
  "Governance check": "Governance",
};

type ProgressBarProps = {
  answeredCount: number;
  questionCount: number;
  groups: string[];
  /** Undefined once the review is finished. */
  currentGroup?: string;
};

export function ProgressBar({
  answeredCount,
  questionCount,
  groups,
  currentGroup,
}: ProgressBarProps) {
  return (
    <div className="mb-7">
      <div
        role="progressbar"
        aria-label="Questions answered"
        aria-valuemin={0}
        aria-valuemax={questionCount}
        aria-valuenow={answeredCount}
        aria-valuetext={`${answeredCount} of ${questionCount}`}
        className="h-3 overflow-hidden rounded-full bg-lilac-leaf/60"
      >
        <div
          className="h-full rounded-full bg-linear-to-r from-primary to-sunset transition-[width] duration-200 motion-reduce:transition-none"
          style={{ width: `${(answeredCount / questionCount) * 100}%` }}
        />
      </div>
      {/* Hidden on phones, where six names don't fit. The card shows the
          current one anyway. */}
      <ol className="mt-2.5 hidden justify-between gap-3 text-[0.8125rem] text-muted-foreground sm:flex">
        {groups.map((group) => (
          <li
            key={group}
            aria-current={group === currentGroup ? "step" : undefined}
            className={cn(
              group === currentGroup && "font-semibold text-primary",
            )}
          >
            {shortNames[group] ?? group}
          </li>
        ))}
      </ol>
    </div>
  );
}
