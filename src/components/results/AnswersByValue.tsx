import { Panel } from "@/components/layout/Panel";
import type { QuestionGroup } from "@/lib/groups";
import { isConcern } from "@/lib/verdict";
import type { Answers } from "@/types/answer";
import { AnswerTag } from "./AnswerTag";

type AnswersByValueProps = { groups: QuestionGroup[]; answers: Answers };

/** Every question and answer, with the advice under each concern. */
export function AnswersByValue({ groups, answers }: AnswersByValueProps) {
  return (
    <Panel aria-labelledby="answers-heading">
      <h2 id="answers-heading" className="text-2xl">
        Answers by value
      </h2>
      {groups.map(({ principle, questions }) => (
        <div key={principle} className="mt-7">
          <h3 className="pb-2 font-sans text-[0.9375rem] font-semibold text-primary">
            {principle}
          </h3>
          <ul>
            {questions.map((question) => {
              const answer = answers[question.id];
              return (
                <li
                  key={question.id}
                  className="flex flex-col items-start gap-x-8 gap-y-2.5 break-inside-avoid border-t py-4 sm:flex-row sm:justify-between"
                >
                  <div className="space-y-2">
                    <p>{question.question}</p>
                    {question.critical && (
                      <p className="w-fit rounded-full print:border print:border-current bg-no-bg px-2.5 py-0.5 text-xs font-semibold text-no">
                        Red line
                      </p>
                    )}
                    {isConcern(question, answer) && (
                      <p className="text-[0.9375rem] leading-relaxed text-muted-foreground">
                        {question.advice}
                      </p>
                    )}
                  </div>
                  <AnswerTag answer={answer} />
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </Panel>
  );
}
