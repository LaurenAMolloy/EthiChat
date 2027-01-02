"use client";

import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { flushSync } from "react-dom";
import { z } from "zod";
import { LeafIcon } from "@/components/layout/LeafIcon";
import { Panel } from "@/components/layout/Panel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useHydrated } from "@/hooks/useHydrated";
import { saveReview } from "@/hooks/useReview";
import {
  startReviewSchema,
  type StartReviewInput,
} from "@/lib/validation/review";
import { FieldError } from "./FieldError";
import { SaveError } from "./SaveError";

// The outline shows which field you are in. It sits outside the border, so it
// still shows when the border is red for an error, and in high-contrast mode.
const fieldStyles =
  "rounded-2xl bg-background/40 px-4 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid md:text-[0.9375rem]";
const labelStyles = "mb-2 text-[0.9375rem] font-semibold text-ink";

type FieldName = keyof StartReviewInput;

/** The messages for each field. A field with nothing wrong is left out. */
type FieldErrors = Partial<Record<FieldName, string[]>>;

export function StartReviewForm() {
  const router = useRouter();
  const isReady = useHydrated();
  const [saveFailed, setSaveFailed] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});

  function startReview(event: SubmitEvent<HTMLFormElement>) {
    // Stay on this page, so nothing typed is lost if the review can't be saved.
    event.preventDefault();
    // Clear any message left from the last try.
    setSaveFailed(false);
    const form = event.currentTarget;
    const result = startReviewSchema.safeParse(
      Object.fromEntries(new FormData(form)),
    );
    if (!result.success) {
      const { fieldErrors } = z.flattenError(result.error);
      // flushSync updates the page straight away, so the message is there for
      // screen readers to read when the first field with a problem is focused.
      flushSync(() => setErrors(fieldErrors));
      form.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
      return;
    }
    setErrors({});
    const isSaved = saveReview({
      // The checked and trimmed answers, not the raw text from the form.
      ...result.data,
      startedAt: Date.now(),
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

  /** Checks a field again as it is corrected, so its message goes once fixed. */
  function recheck(name: FieldName, value: string) {
    if (!errors[name]) {
      return;
    }
    const result = startReviewSchema.shape[name].safeParse(value);
    setErrors({
      ...errors,
      [name]: result.success
        ? undefined
        : result.error.issues.map((issue) => issue.message),
    });
  }

  /** What all three fields share, including the link to their error message. */
  function getFieldProps(name: FieldName, id: string) {
    const hasError = Boolean(errors[name]);
    return {
      id,
      name,
      required: true,
      "aria-invalid": hasError,
      "aria-describedby": hasError ? `${id}-error privacy-note` : "privacy-note",
      onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        recheck(name, event.target.value),
    };
  }

  return (
    <Panel aria-labelledby="start-review-heading">
      <h2 id="start-review-heading" className="text-[1.625rem]">
        Start a review
      </h2>
      <p className="mt-1.5 text-sm text-muted-foreground">
        All fields are required.
      </p>
      {/* noValidate turns off the browser's own pop-ups, so ours show instead. */}
      <form onSubmit={startReview} noValidate className="mt-4 space-y-4.5">
        <div>
          <Label htmlFor="tool-name" className={labelStyles}>
            Tool name
          </Label>
          <Input
            {...getFieldProps("toolName", "tool-name")}
            placeholder="e.g. a writing feedback tool"
            className={`h-12 ${fieldStyles}`}
          />
          <FieldError id="tool-name-error" message={errors.toolName?.[0]} />
        </div>
        <div>
          <Label htmlFor="purpose" className={labelStyles}>
            What will it be used for?
          </Label>
          <Textarea
            {...getFieldProps("purpose", "purpose")}
            placeholder="e.g. Year 7 English, feedback on drafts"
            // wrap-anywhere stops a long web link making the page too wide.
            className={`min-h-21 py-3 wrap-anywhere ${fieldStyles}`}
          />
          <FieldError id="purpose-error" message={errors.purpose?.[0]} />
        </div>
        <div>
          <Label htmlFor="reviewed-by-role" className={labelStyles}>
            Reviewed by (role)
          </Label>
          <Input
            {...getFieldProps("reviewedByRole", "reviewed-by-role")}
            placeholder="e.g. AI review panel"
            className={`h-12 ${fieldStyles}`}
          />
          <FieldError
            id="reviewed-by-role-error"
            message={errors.reviewedByRole?.[0]}
          />
        </div>
        <p
          id="privacy-note"
          className="rounded-2xl bg-muted/70 px-3.5 py-3 text-sm leading-normal text-muted-foreground"
        >
          Please don&apos;t enter anyone&apos;s name or personal data, including
          your own. EthiChat only keeps details of the tool, your answers and
          your role.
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
