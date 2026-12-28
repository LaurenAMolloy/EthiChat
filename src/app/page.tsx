import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <PageShell
      headerContent={
        <Link
          href="/register"
          className={cn(
            buttonVariants({ variant: "outline" }),
            "h-10 rounded-full bg-card/70 px-4.5 text-[0.9375rem] text-primary hover:text-primary",
          )}
        >
          View the AI register
        </Link>
      }
    >
      <h1 className="text-5xl sm:text-6xl">EthiChat</h1>
      <p className="mt-3 text-lg text-muted-foreground">Coming soon</p>
    </PageShell>
  );
}
