import { LeafIcon } from "@/components/layout/LeafIcon";
import { Button } from "@/components/ui/button";

type AdviceBoxProps = {
  advice: string;
  isOpen: boolean;
  onToggle: () => void;
};

export function AdviceBox({ advice, isOpen, onToggle }: AdviceBoxProps) {
  return (
    <div className="mt-6">
      {/* role="status" asks screen readers to read the advice when it opens by
          itself. The div has to be on the page already for that to work, so
          only its contents come and go. */}
      <div id="advice" role="status">
        {isOpen && (
          <div className="mb-4 flex gap-4 rounded-3xl bg-muted/70 p-5 sm:px-6">
            <LeafIcon
              className="mt-0.5 size-6 shrink-0"
              leafClassName="fill-leaf"
              veinClassName="stroke-yes"
            />
            <p className="leading-relaxed">{advice}</p>
          </div>
        )}
      </div>
      <Button
        type="button"
        variant="link"
        className="h-11 px-0 text-[0.9375rem] underline"
        aria-expanded={isOpen}
        aria-controls="advice"
        onClick={onToggle}
      >
        {isOpen ? "Hide advice" : "Why does this matter?"}
      </Button>
    </div>
  );
}
