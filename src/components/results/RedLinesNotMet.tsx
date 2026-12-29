import { Panel } from "@/components/layout/Panel";
import type { Question } from "@/types/question";

type RedLinesNotMetProps = { questions: Question[] };

export function RedLinesNotMet({ questions }: RedLinesNotMetProps) {
  return (
    <Panel
      aria-labelledby="red-lines-heading"
      className="border-2 border-no/40 shadow-none print:break-inside-avoid"
    >
      <h2 id="red-lines-heading" className="text-2xl text-no">
        Red lines not met
      </h2>
      <ul className="mt-4 list-disc space-y-2 pl-5">
        {questions.map((question) => (
          <li key={question.id}>{question.question}</li>
        ))}
      </ul>
    </Panel>
  );
}
