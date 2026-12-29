"use client";

import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type SubmitEvent } from "react";
import { LeafIcon } from "@/components/layout/LeafIcon";
import { Panel } from "@/components/layout/Panel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useHydrated } from "@/hooks/useHydrated";
import { saveReview } from "@/hooks/useReview";
import { SaveError } from "./SaveError";

const fieldStyles =
  "rounded-2xl bg-background/40 px-4 text-base md:text-[0.9375rem]";
const labelStyles = "mb-2 text-[0.9375rem] font-semibold text-ink";

/**
 * "required" stops empty fields, but lets a field of only spaces through. This
 * trims the spaces, then asks the browser to check the form again.
 */
function trimAndCheck(form: HTMLFormElement): boolean {
  for (const field of form.elements) {
    if (
      field instanceof HTMLInputElement ||
      field instanceof HTMLTextAreaElement
    ) {
      field.value = field.value.trim();
    }
  }
  return form.reportValidity();
}

export function StartReviewForm() {
  const router = useRouter();
  const isReady = useHydrated();
  const [saveFailed, setSaveFailed] = useState(false);

  function startReview(event: SubmitEvent<HTMLFormElement>) {
    // Stay on this page, so nothing typed is lost if the review can't be saved.
    event.preventDefault();
    const form = event.currentTarget;
    if (!trimAndCheck(form)) {
      return;
    }
    const formData = new FormData(form);
    const isSaved = saveReview({
      startedAt: Date.now(),
      toolName: String(formData.get("toolName")),
      purpose: String(formData.get("purpose")),
      reviewedByRole: String(formData.get("reviewedByRole")),
      answers: {},
      currentIndex: 0,
    });
    setSaveFailed(!isSaved);
    if (isSaved) {
      // Next.js keeps this page in the background, so without this the next
      // review would start with this tool's details already filled in.
      form.reset();
      router.push("/review");
    }
  }

  return (
    <Panel aria-labelledby="start-review-heading">
      <h2 id="start-review-heading" className="text-[1.625rem]">
        Start a review
      </h2>
      <form onSubmit={startReview} className="mt-4 space-y-4.5">
        <div>
          <Label htmlFor="tool-name" className={labelStyles}>
            Tool name
          </Label>
          <Input
            id="tool-name"
            name="toolName"
            required
            placeholder="e.g. a writing feedback tool"
            aria-describedby="privacy-note"
            className={`h-12 ${fieldStyles}`}
          />
        </div>
        <div>
          <Label htmlFor="purpose" className={labelStyles}>
            What will it be used for?
          </Label>
          <Textarea
            id="purpose"
            name="purpose"
            required
            placeholder="e.g. Year 7 English, feedback on drafts"
            aria-describedby="privacy-note"
            className={`min-h-21 py-3 ${fieldStyles}`}
          />
        </div>
        <div>
          <Label htmlFor="reviewed-by-role" className={labelStyles}>
            Reviewed by (role)
          </Label>
          <Input
            id="reviewed-by-role"
            name="reviewedByRole"
            required
            placeholder="e.g. AI review panel"
            aria-describedby="privacy-note"
            className={`h-12 ${fieldStyles}`}
          />
        </div>
        <p
          id="privacy-note"
          className="rounded-2xl bg-muted/70 px-3.5 py-3 text-sm leading-normal text-muted-foreground"
        >
          Please don&apos;t enter student names or personal data. EthiChat only
          records information about the tool.
        </p>
        {saveFailed && <SaveError />}
        {/* On a slow connection the page shows before its JavaScript arrives,
            so the button says it is getting ready instead of ignoring clicks. */}
        <Button
          type="submit"
          size="pill"
          disabled={!isReady}
          className="min-w-52 disabled:bg-secondary disabled:text-secondary-foreground disabled:opacity-100"
        >
          {isReady ? (
            <>
              Start review
              <ArrowRight aria-hidden="true" />
            </>
          ) : (
            <>
              <LeafIcon
                className="size-5 origin-bottom-left motion-safe:animate-sway"
                leafClassName="fill-leaf"
                veinClassName="stroke-yes"
              />
              Getting ready…
            </>
          )}
        </Button>
      </form>
    </Panel>
  );
}
