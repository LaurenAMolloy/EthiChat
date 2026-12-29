import Link from "next/link";
import { LeafIcon } from "./LeafIcon";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3 rounded-full">
      <span className="flex size-10 items-center justify-center rounded-full bg-primary">
        <LeafIcon
          className="size-6"
          leafClassName="fill-secondary"
          veinClassName="stroke-primary"
        />
      </span>
      <span className="font-heading text-2xl font-[650] text-ink">
        EthiChat
      </span>
    </Link>
  );
}
