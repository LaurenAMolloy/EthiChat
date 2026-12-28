import type { ReactNode } from "react";
import { Logo } from "./Logo";

type HeaderProps = {
  /** What goes on the right. It changes from screen to screen. */
  children?: ReactNode;
};

export function Header({ children }: HeaderProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <Logo />
      {children}
    </header>
  );
}
