import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans, JetBrains_Mono, Caveat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://chandratej.com"),
  title:
    "The FDE Chronicles — Chandra Teja Akkala | Applied AI & Forward Deployed Engineering",
  description:
    "Applied AI Engineer (3.5+ years) specializing in Generative AI, Agentic AI Systems, Hybrid RAG Architecture, and Forward Deployed Engineering. Less hype. More deployment.",
  keywords: [
    "Applied AI Engineer",
    "Generative AI Engineering",
    "Agentic AI Systems",
    "RAG Architecture",
    "Forward Deployed Engineering",
    "Chandra Teja Akkala",
    "The FDE Chronicles",
  ],
  alternates: {
    canonical: "https://chandratej.com",
  },
  openGraph: {
    title:
      "The FDE Chronicles — Chandra Teja Akkala | Applied AI & Agentic Systems",
    description:
      "Building grounded AI systems, reliable agentic workflows, and enterprise integrations that bridge AI capabilities and real-world business problems.",
    url: "https://chandratej.com",
    siteName: "The FDE Chronicles",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "The FDE Chronicles — Chandra Teja Akkala | Applied AI Engineer",
    description:
      "Applied AI Engineer | Agentic Systems & Forward Deployed Engineering. Less hype. More deployment.",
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
      className={`${newsreader.variable} ${jakarta.variable} ${jetbrains.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-espresso text-ivory paper-grain selection:bg-terracotta/30 selection:text-ivory">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-md focus:bg-mustard focus:text-espresso focus:font-semibold"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1 flex flex-col">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
