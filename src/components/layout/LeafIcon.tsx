type LeafIconProps = {
  className?: string;
  /** Tailwind classes for the leaf shape, e.g. `fill-leaf`. */
  leafClassName: string;
  /** Tailwind classes for the line down the middle, e.g. `stroke-yes`. */
  veinClassName: string;
};

/** The EthiChat leaf. Always decorative, so screen readers skip it. */
export function LeafIcon({
  className,
  leafClassName,
  veinClassName,
}: LeafIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M20 3C10 4 3 10 4 20C14 20 20 13 20 3Z" className={leafClassName} />
      <path
        d="M4 20L15 9"
        className={veinClassName}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
