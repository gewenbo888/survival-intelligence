import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { Providers } from "@/contexts/Providers";
import Chrome from "@/components/Chrome";

export const metadata: Metadata = {
  metadataBase: new URL("https://survival-intelligence.psyverse.fun"),
  title: "Survival Intelligence · 生存智能",
  description:
    "A comparative-civilization platform on adaptive leadership, decentralized coordination, and how societies survive long shocks. Bilingual, institutional, non-essentialist.",
  keywords: [
    "survival intelligence",
    "adaptive leadership",
    "comparative civilizations",
    "Liu Bang",
    "Han dynasty",
    "diaspora institutions",
    "Jewish history",
    "Armenian history",
    "Parsi history",
    "Hakka migration",
    "Huguenot diaspora",
    "overseas Chinese",
    "institutional history",
    "生存智能",
    "刘邦",
    "离散社群",
    "比较文明",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/", "x-default": "/" },
  },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Survival Intelligence · 生存智能" }],
    title: "Survival Intelligence",
    description:
      "How adaptive leadership and decentralized institutions help civilizations survive long shocks. A comparative, institutional study.",
    url: "https://survival-intelligence.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "Survival Intelligence · 生存智能",
    description: "Liu Bang, diaspora institutions, and the architecture of long-run resilience.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#9b4422" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf6" },
    { media: "(prefers-color-scheme: dark)",  color: "#0a0907" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{
  var t=localStorage.getItem("si.theme");
  var prefDark=window.matchMedia("(prefers-color-scheme: dark)").matches;
  var dark = t? t==="dark" : prefDark;
  if(dark) document.documentElement.classList.add("dark");
  var l=localStorage.getItem("si.lang");
  if(l==="zh"||l==="en") document.documentElement.lang = l==="zh"?"zh-CN":"en";
}catch(e){}})();`,
          }}
        />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Survival Intelligence",
              description:
                "Comparative-civilization platform on adaptive leadership and decentralized resilience.",
              url: "https://survival-intelligence.psyverse.fun/",
              inLanguage: ["en", "zh-CN"],
              author: { "@type": "Person", name: "Gewenbo", url: "https://psyverse.fun/" },
              publisher: { "@type": "Organization", name: "Psyverse", url: "https://psyverse.fun/" },
            }),
          }}
        />
      </head>
      <body className="font-display">
        <Providers>
          <Chrome>{children}</Chrome>
        </Providers>
        <Script
          src="https://analytics-dashboard-two-blue.vercel.app/tracker.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
