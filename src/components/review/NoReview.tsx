import Link from "next/link";
import { Panel } from "@/components/layout/Panel";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Shown if someone opens `/review` without filling in the start form. */
export function NoReview() {
  return (
    <Panel aria-labelledby="no-review-heading">
      <h1 id="no-review-heading" className="text-[1.625rem] sm:text-4xl">
        No review in progress
      </h1>
      <p className="mt-4 text-lg">
        Tell us about the tool first, then you can answer the questions.
      </p>
      <Link href="/" className={cn(buttonVariants({ size: "pill" }), "mt-8")}>
        Start a review
      </Link>
    </Panel>
  );
}
