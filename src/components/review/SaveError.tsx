/** Shown when the browser can't save the review, e.g. storage is blocked. */
export function SaveError() {
  return (
    <p
      role="alert"
      className="rounded-2xl bg-no-bg px-3.5 py-3 text-sm leading-normal text-no"
    >
      Your browser couldn&apos;t save this. Check that it allows this website to
      store data, then try again.
    </p>
  );
}
