import type { Metadata } from "next";
import { Inter, Playfair_Display, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Toaster } from "sonner";
import "../styles/globals.css";
import "../styles/animations.css";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CookieConsentProvider } from "@/components/providers/CookieConsentProvider";
import { SearchProvider } from "@/contexts/SearchContext";
import { PersonalizationProvider } from "@/contexts/PersonalizationContext";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { MicrosoftClarity } from "@/components/analytics/MicrosoftClarity";
import { GlobalSearch } from "@/components/search/GlobalSearch";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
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
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased text-text-primary bg-bg-light">
        <ThemeProvider>
          <CookieConsentProvider>
            <SearchProvider>
              <PersonalizationProvider>
                {/* a11y: skip to content */}
                <a
                  href="#main-content"
                  className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-accent-primary focus:text-primary-dark focus:rounded-lg focus:font-medium focus:text-sm"
                >
                  Skip to main content
                </a>

                <ScrollProgress />
                <Navbar />
                <GlobalSearch />
                <main id="main-content" className="min-h-screen pt-0">
                  {children}
                </main>
                <Footer />

                <Toaster
                  position="bottom-right"
                  expand={false}
                  richColors
                  closeButton
                  toastOptions={{
                    className: 'dark:!bg-gray-900 dark:!text-white dark:!border-gray-700',
                  }}
                />
                <Analytics />
                <SpeedInsights />
                <GoogleAnalytics />
                <MicrosoftClarity />
              </PersonalizationProvider>
            </SearchProvider>
          </CookieConsentProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
