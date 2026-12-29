import type { Metadata } from "next";
import { DM_Sans, Playfair_Display, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AskAnushka } from "@/components/AskAnushka";
import { MotionProvider } from "@/components/MotionWrapper";
import { SiteBackground } from "@/components/SiteBackground";
import { CursorSpotlight } from "@/components/CursorSpotlight";
import { ScrollProgress } from "@/components/ScrollProgress";
import { PROFILE } from "@/data/profile";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title: "Anushka | Data Analyst Portfolio | SQL, Python & Power BI",
  description:
    "Explore Anushka's portfolio featuring financial analytics, SQL investigations, Python, Power BI, customer segmentation, business intelligence and applied AI document intelligence.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Anushka | Data Analyst Portfolio | SQL, Python & Power BI",
    description:
      "I check the number before you trust it. Verified case studies across Finance360, E-Commerce Retention, Retail Win-Back, and AI Citizen Assistant.",
    type: "website",
    url: "/",
    siteName: "Anushka — Data Analytics Portfolio",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anushka | Data Analyst Portfolio",
    description:
      "Verified Data Analytics case studies across SQL, Python, Power BI, DAX, customer segmentation & applied AI.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${spaceGrotesk.variable} ${dmSans.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-ivory font-sans text-ink antialiased">
        <SiteBackground />
        <CursorSpotlight />
        <ScrollProgress />
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-ivory"
          >
            Skip to main content
          </a>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <AskAnushka />
        </MotionProvider>
      </body>
    </html>
  );
}
