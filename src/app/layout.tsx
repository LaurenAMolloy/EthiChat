import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { FocusOnNavigation } from "@/components/layout/FocusOnNavigation";
import "./globals.css";

// No `weight` option, so we get the variable font. Our headings use 650,
// which isn't one of the standard weights.
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "EthiChat",
  description:
    "Helps a school's AI review panel decide whether to use an AI tool.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        {children}
        <FocusOnNavigation />
      </body>
    </html>
  );
}
