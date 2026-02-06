import type { Metadata } from "next";
import { Inter, Playfair_Display, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "../styles/globals.css";
import "../styles/animations.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CookieConsentProvider } from "@/components/providers/CookieConsentProvider";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { MicrosoftClarity } from "@/components/analytics/MicrosoftClarity";
import { GlobalSearch } from "@/components/search/GlobalSearch";
import { constructMetadata } from "@/utils/metadata";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

export const metadata = constructMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${jetbrains.variable}`}>
      <body className="font-sans antialiased text-text-primary bg-bg-light">
        <CookieConsentProvider>
          {/* a11y: skip to content */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-accent-primary focus:text-primary-dark focus:rounded-lg focus:font-medium focus:text-sm"
          >
            Skip to main content
          </a>

          <Navbar />
          <GlobalSearch />
          <main id="main-content" className="min-h-screen pt-0">
             {children}
          </main>
          <Footer />
          <Analytics />
          <SpeedInsights />
          <GoogleAnalytics />
          <MicrosoftClarity />
        </CookieConsentProvider>
      </body>
    </html>
  );
}
