import Link from "next/link";
import { LeafDecoration } from "@/components/layout/LeafDecoration";
import { PageShell } from "@/components/layout/PageShell";
import { Intro } from "@/components/review/Intro";
import { StartReviewForm } from "@/components/review/StartReviewForm";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <PageShell
      decoration={<LeafDecoration />}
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
      <div className="grid gap-12 lg:grid-cols-[1fr_1.17fr]">
        <Intro />
        <StartReviewForm />
      </div>
    </PageShell>
  );
}
