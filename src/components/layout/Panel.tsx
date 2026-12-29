import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** The white rounded box that forms and questions sit in. */
export function Panel({ className, ...props }: ComponentProps<"section">) {
  return (
    <section
      className={cn(
        "rounded-[2rem] border bg-card/94 p-6 shadow-xl shadow-primary/10 sm:p-9 print:rounded-xl print:p-5 print:box-decoration-clone print:shadow-none",
        className,
      )}
      {...props}
    />
  );
}
