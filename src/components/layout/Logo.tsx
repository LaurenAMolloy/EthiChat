import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3 rounded-full">
      <span className="flex size-10 items-center justify-center rounded-full bg-primary">
        {/* Decorative: the word "EthiChat" already names the link. */}
        <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
          <path
            d="M20 3C10 4 3 10 4 20C14 20 20 13 20 3Z"
            className="fill-secondary"
          />
          <path
            d="M4 20L15 9"
            className="stroke-primary"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="font-heading text-2xl font-[650] text-ink">
        EthiChat
      </span>
    </Link>
  );
}
