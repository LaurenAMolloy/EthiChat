import type { ReactNode } from "react";
import { Logo } from "./Logo";

type HeaderProps = {
  /** Shown beside the leaf, in place of the word "EthiChat". */
  title?: ReactNode;
  /** What goes on the right. It changes from screen to screen. */
  children?: ReactNode;
};

export function Header({ title, children }: HeaderProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      {title ? (
        <div className="flex min-w-0 items-center gap-3">
          <Logo iconOnly />
          {title}
        </div>
      ) : (
        <Logo />
      )}
      {children}
    </header>
  );
}
