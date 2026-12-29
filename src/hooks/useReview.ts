import { useSyncExternalStore } from "react";
import { parseReview } from "@/lib/review";
import type { Review } from "@/types/review";

// The review is kept in sessionStorage: it stays in this browser tab, survives
// a refresh, and is never sent to a server.
const storageKey = "ethichat-review";

// Functions to call when the review changes, so React knows to redraw.
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Gives back false if the browser couldn't save, e.g. storage is blocked. */
export function saveReview(review: Review): boolean {
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(review));
  } catch {
    return false;
  }
  listeners.forEach((listener) => listener());
  return true;
}

/** Blocked storage can't be read either, so treat it as no review. */
function readReview() {
  try {
    return sessionStorage.getItem(storageKey);
  } catch {
    return null;
  }
}

/**
 * The saved review, or `null` if none has been started or the saved one is
 * damaged. It is `undefined` while the page first loads, because the server
 * can't see sessionStorage.
 */
export function useReview(questionCount: number): Review | null | undefined {
  const saved = useSyncExternalStore(
    subscribe,
    readReview,
    () => undefined,
  );
  // Storage only holds text, so turn it back into an object.
  return typeof saved === "string" ? parseReview(saved, questionCount) : saved;
}
