import type { Ref } from "react";
import { Panel } from "@/components/layout/Panel";
import { Button } from "@/components/ui/button";

type ReviewFinishedProps = {
  headingRef: Ref<HTMLHeadingElement>;
  onBack: () => void;
};

/** Stands in for the results screen until it is built. */
export function ReviewFinished({ headingRef, onBack }: ReviewFinishedProps) {
  return (
    <Panel aria-labelledby="finished-heading">
      <h1
        id="finished-heading"
        ref={headingRef}
        tabIndex={-1}
        className="text-[1.625rem] outline-none sm:text-4xl"
      >
        Results coming soon
      </h1>
      <p className="mt-4 text-lg">
        You&apos;ve reached the end of the questions. The verdict will appear
        here.
      </p>
      <Button
        type="button"
        variant="outline"
        size="pill"
        className="mt-8 border-2 border-primary text-primary hover:text-primary"
        onClick={onBack}
      >
        Back to questions
      </Button>
    </Panel>
  );
}
