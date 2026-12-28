import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";

type PageShellProps = {
  /** Passed to the right-hand side of the header. */
  headerContent?: ReactNode;
  children: ReactNode;
};

/** The header, main content and footer, with the same margins on each page. */
export function PageShell({ headerContent, children }: PageShellProps) {
  return (
    <div className="mx-auto flex min-h-dvh max-w-[70rem] flex-col gap-10 px-5 py-6 sm:px-10 sm:py-10">
      <Header>{headerContent}</Header>
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
