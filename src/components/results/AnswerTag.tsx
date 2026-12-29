import { cn } from "@/lib/utils";
import type { Answer } from "@/types/answer";

const tags: Record<Answer | "none", { label: string; colour: string }> = {
  yes: { label: "Yes", colour: "bg-yes-bg text-yes" },
  no: { label: "No", colour: "bg-no-bg text-no" },
  unsure: { label: "Not sure", colour: "bg-unsure-bg text-unsure" },
  none: { label: "Not answered", colour: "bg-muted text-muted-foreground" },
};

export function AnswerTag({ answer }: { answer?: Answer }) {
  const { label, colour } = tags[answer ?? "none"];
  return (
    <span
      className={cn(
        "shrink-0 rounded-full print:border print:border-current px-3.5 py-1 text-sm font-semibold",
        colour,
      )}
    >
      {label}
    </span>
  );
}
