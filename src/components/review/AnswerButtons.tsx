import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Answer } from "@/types/answer";

const options: { value: Answer; label: string; selectedStyles: string }[] = [
  {
    value: "yes",
    label: "Yes",
    selectedStyles: "border-yes bg-yes-bg text-yes",
  },
  { value: "no", label: "No", selectedStyles: "border-no bg-no-bg text-no" },
  {
    value: "unsure",
    label: "Not sure",
    selectedStyles: "border-unsure bg-unsure-bg text-unsure",
  },
];

type AnswerButtonsProps = {
  questionId: number;
  answer?: Answer;
  onAnswer: (answer: Answer) => void;
};

export function AnswerButtons({
  questionId,
  answer,
  onAnswer,
}: AnswerButtonsProps) {
  return (
    <fieldset
      aria-labelledby="question-heading"
      className="mt-6 flex flex-wrap gap-3"
    >
      {options.map((option) => {
        const isSelected = answer === option.value;
        return (
          <label
            key={option.value}
            className={cn(
              "relative flex h-13 min-w-36 cursor-pointer items-center justify-center gap-2 rounded-full border-2 px-6 font-semibold transition-colors duration-150 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring motion-reduce:transition-none",
              isSelected
                ? option.selectedStyles
                : "border-input bg-background/40 text-ink hover:bg-secondary",
            )}
          >
            {/* A real radio button, see-through and stretched over the label.
                Keyboards and screen readers still find it. */}
            <input
              type="radio"
              name={`question-${questionId}`}
              value={option.value}
              checked={isSelected}
              onChange={() => onAnswer(option.value)}
              className="absolute inset-0 size-full cursor-pointer appearance-none rounded-full opacity-0"
            />
            {/* A tick as well as a colour, for anyone who can't tell the
                colours apart. */}
            {isSelected && <Check className="size-4" aria-hidden="true" />}
            {option.label}
          </label>
        );
      })}
    </fieldset>
  );
}
