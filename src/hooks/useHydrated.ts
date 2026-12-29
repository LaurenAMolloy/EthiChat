import { useSyncExternalStore } from "react";

// The answer only ever changes once, so there is nothing to listen for.
const subscribe = () => () => {};

/**
 * `false` in the page the server sends, then `true` once React has connected
 * its JavaScript to that page ("hydration"). Before then, buttons can be seen
 * but don't work yet.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
