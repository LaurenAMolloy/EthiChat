import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const fieldStyles =
  "rounded-2xl bg-background/40 px-4 text-base md:text-[0.9375rem]";
const labelStyles = "mb-2 text-[0.9375rem] font-semibold text-ink";

export function StartReviewForm() {
  return (
    <section
      aria-labelledby="start-review-heading"
      className="rounded-[2rem] border bg-card/94 p-6 shadow-xl shadow-primary/10 sm:p-9"
    >
      <h2 id="start-review-heading" className="text-[1.625rem]">
        Start a review
      </h2>
      <form className="mt-4 space-y-4.5">
        <div>
          <Label htmlFor="tool-name" className={labelStyles}>
            Tool name
          </Label>
          <Input
            id="tool-name"
            name="toolName"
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
        {/* type="button" stops the browser submitting the form and reloading
            the page. The question screen will connect this button. */}
        <Button type="button" size="pill">
          Start review
          <ArrowRight aria-hidden="true" />
        </Button>
      </form>
    </section>
  );
}
