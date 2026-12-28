import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";

export const metadata: Metadata = {
  title: "AI register | EthiChat",
};

export default function RegisterPage() {
  return (
    <PageShell>
      <h1 className="text-4xl sm:text-5xl">AI register</h1>
      <p className="mt-3 text-lg text-muted-foreground">Coming soon</p>
    </PageShell>
  );
}
