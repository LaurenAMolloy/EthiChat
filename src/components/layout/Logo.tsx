import Link from "next/link";
import { LeafIcon } from "./LeafIcon";

type LogoProps = {
  /** Show just the leaf, when the header has a title of its own. */
  iconOnly?: boolean;
};

export function Logo({ iconOnly = false }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label={iconOnly ? "EthiChat home" : undefined}
      className="flex shrink-0 items-center gap-3 rounded-full"
    >
      <span className="flex size-10 items-center justify-center rounded-full bg-primary [print-color-adjust:exact]">
        <LeafIcon
          className="size-6"
          leafClassName="fill-secondary"
          veinClassName="stroke-primary"
        />
      </span>
      {!iconOnly && (
        <span className="font-heading text-2xl font-[650] text-ink">
          EthiChat
        </span>
      )}
    </Link>
  );
}
