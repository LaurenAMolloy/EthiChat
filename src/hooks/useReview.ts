import { useSyncExternalStore } from "react";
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

export function saveReview(review: Review) {
  sessionStorage.setItem(storageKey, JSON.stringify(review));
  listeners.forEach((listener) => listener());
}

/**
 * The saved review, or `null` if none has been started. It is `undefined`
 * while the page first loads, because the server can't see sessionStorage.
 */
export function useReview(): Review | null | undefined {
  const saved = useSyncExternalStore(
    subscribe,
    () => sessionStorage.getItem(storageKey),
    () => undefined,
  );
  // Storage only holds text, so turn it back into an object.
  return typeof saved === "string" ? JSON.parse(saved) : saved;
}
