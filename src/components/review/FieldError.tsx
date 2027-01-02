import { CircleAlert } from "lucide-react";

type FieldErrorProps = {
  /** The field points to this id, so screen readers read the two together. */
  id: string;
  /** Left out when there is nothing wrong with the field. */
  message?: string;
};

/** What to put right, shown under a form field. */
export function FieldError({ id, message }: FieldErrorProps) {
  if (!message) {
    return null;
  }
  return (
    <p id={id} className="mt-2 flex items-start gap-1.5 text-sm text-no">
      <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      {message}
    </p>
  );
}
