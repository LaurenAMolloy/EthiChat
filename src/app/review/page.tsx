import type { Metadata } from "next";
import { ReviewFlow } from "@/components/review/ReviewFlow";

export const metadata: Metadata = {
  title: "Review questions | EthiChat",
};

export default function ReviewPage() {
  return <ReviewFlow />;
}
