import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import { Navigation } from "@/components/navigation";
import { SiteFooter } from "@/components/site-footer";
import { getSiteContent } from "@/lib/content";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "peaq13 - Award Concept Relaunch",
  description: "High-concept relaunch with full legacy route parity, rich media, and expressive interaction design.",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const content = await getSiteContent();

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${playfairDisplay.variable} ${dmSans.variable}`}>
        <Navigation menuItems={content.menuItems} />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
