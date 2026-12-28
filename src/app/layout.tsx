import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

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
  title: "Clay Jenkins & Associates | Personal injury lawyers in Waxahachie since 1948",
  description:
    "Personal injury lawyers in Waxahachie, Ellis County, since 1948. No win, no fee. Call (972) 938-1234, any time, for a free consultation.",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bodoni.variable} ${instrument.variable}`} suppressHydrationWarning>
      <body>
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
