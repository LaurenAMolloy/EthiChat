"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Moves the keyboard to the main heading when someone goes to another page.
 * Next.js swaps the page without a full reload, so the link or button they
 * pressed disappears, and without this the keyboard would lose its place.
 * Screen readers also read the heading out, which says where they are.
 */
export function FocusOnNavigation() {
  const pathname = usePathname();
  const lastPathname = useRef(pathname);

  useEffect(() => {
    // Do nothing on the first page, because the browser handles that itself.
    if (lastPathname.current === pathname) {
      return;
    }
    lastPathname.current = pathname;
    // Next.js keeps earlier pages hidden in the background, so look for the
    // heading that takes up space on the screen. (checkVisibility() would be
    // simpler, but older versions of Safari don't have it.)
    const heading = Array.from(document.querySelectorAll("h1")).find(
      (h1) => h1.getClientRects().length > 0,
    );
    if (heading) {
      // Lets our code move focus here, without adding a Tab stop.
      heading.tabIndex = -1;
      // Next.js already looks after scrolling, including on "back".
      heading.focus({ preventScroll: true });
    }
  }, [pathname]);

  return null;
}
