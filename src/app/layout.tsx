import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const siteUrl = "https://clay-jenkins-redesign.netlify.app";

const bodoni = localFont({
  src: "../../node_modules/@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-opsz-normal.woff2",
  variable: "--font-bodoni",
  weight: "400 900",
  display: "swap",
  preload: true,
  // next/font writes these unquoted, so no names with digits ("Bodoni 72" broke the whole stack).
  fallback: ["Didot", "Georgia", "serif"],
});

const instrument = localFont({
  src: "../../node_modules/@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2",
  variable: "--font-instrument",
  weight: "400 700",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Clay Jenkins & Associates | Personal Injury Lawyers in Waxahachie",
    template: "%s | Clay Jenkins & Associates",
  },
  description:
    "Clay Jenkins & Associates has represented personal injury clients in Waxahachie and Ellis County since 1948. Call (972) 938-1234 for a free consultation.",
  applicationName: "Clay Jenkins & Associates",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Clay Jenkins & Associates",
    title: "Clay Jenkins & Associates | Personal Injury Lawyers in Waxahachie",
    description:
      "Personal injury representation in Waxahachie and Ellis County since 1948. Call (972) 938-1234 for a free consultation.",
  },
  twitter: {
    card: "summary",
    title: "Clay Jenkins & Associates | Personal Injury Lawyers in Waxahachie",
    description:
      "Personal injury representation in Waxahachie and Ellis County since 1948. Call (972) 938-1234 for a free consultation.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": ["LegalService", "Attorney"],
    name: "Clay Jenkins & Associates",
    url: siteUrl,
    telephone: "+1-972-938-1234",
    foundingDate: "1948",
    address: {
      "@type": "PostalAddress",
      streetAddress: "516 W. Main Street",
      addressLocality: "Waxahachie",
      addressRegion: "TX",
      postalCode: "75165",
      addressCountry: "US",
    },
    areaServed: ["Waxahachie", "Ellis County", "Texas"],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.6",
      reviewCount: "54",
      bestRating: "5",
    },
  };

  return (
    <html lang="en" className={`${bodoni.variable} ${instrument.variable}`} suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {/* Loader runs once per session: hide it before first paint on repeat views.
            At the start of <body>, not in <head>: a non-hoistable script in <head>
            makes React hydrate the head node by node, and Netlify injects an HTML
            comment there, which caused React error #418 on the live site. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('cj-loader-seen')==='1')document.documentElement.classList.add('no-loader')}catch(e){}",
          }}
        />
        <noscript>
          <style>{".ppl__two-text .word{color:#F4EFE6!important}"}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
