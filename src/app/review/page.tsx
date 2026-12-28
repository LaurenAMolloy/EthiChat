import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { ReviewFlow } from "@/components/review/ReviewFlow";

export const metadata: Metadata = {
  title: "Review questions | EthiChat",
};

export default function ReviewPage() {
  return (
    <PageShell narrow>
      <ReviewFlow />
    </PageShell>
  );
}
