import type { Metadata } from "next";
import "./globals.css";
import { KaroShell } from "@/components/KaroShell";
import { PORTFOLIO_COPY } from "@/lib/agrima-data";

export const metadata: Metadata = {
  title: PORTFOLIO_COPY.titleTag,
  description: `${PORTFOLIO_COPY.heroLeadBold} ${PORTFOLIO_COPY.heroBody}`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="chrome-desktop" suppressHydrationWarning>
      <body className="antialiased bg-white text-black" suppressHydrationWarning>
        <KaroShell>{children}</KaroShell>
      </body>
    </html>
  );
}
