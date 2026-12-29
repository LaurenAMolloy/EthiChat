import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { cn } from "@/lib/utils";

// Each includes the space at the sides.
const widths = {
  wide: "max-w-[70rem]",
  medium: "max-w-[65rem]",
  narrow: "max-w-[58.75rem]",
};

type PageShellProps = {
  /** Shown beside the leaf, in place of the word "EthiChat". */
  headerTitle?: ReactNode;
  /** Passed to the right-hand side of the header. */
  headerContent?: ReactNode;
  /** Artwork shown behind the page, such as leaves. */
  decoration?: ReactNode;
  width?: keyof typeof widths;
  /** Moves the sunrise from the top right to the top left. */
  sunriseLeft?: boolean;
  children: ReactNode;
};

/** The header, main content and footer, with the same margins on each page. */
export function PageShell({
  headerTitle,
  headerContent,
  decoration,
  width = "wide",
  sunriseLeft = false,
  children,
}: PageShellProps) {
  return (
    // "isolate" keeps the artwork behind this page's content, but in front of
    // the background gradient.
    <div className={cn("relative isolate", sunriseLeft && "bg-sunrise-left")}>
      {decoration && <div className="print:hidden">{decoration}</div>}
      <div
        className={cn(
          "mx-auto flex min-h-dvh flex-col gap-10 px-5 py-6 sm:px-10 sm:py-10",
          // On paper, plain blocks split across pages better than flex.
          "print:block print:min-h-0 print:max-w-none print:space-y-6 print:p-0",
          widths[width],
        )}
      >
        <Header title={headerTitle}>{headerContent}</Header>
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </div>
  );
}
