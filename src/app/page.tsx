import { Hero } from "@/components/site/Hero";
import { SiteChrome } from "@/components/site/SiteChrome";
import { SmoothScroll } from "@/components/site/SmoothScroll";

export default function Home() {
  return (
    <>
      <a className="sr-only-focusable btn btn-gold" href="#main" style={{ position: "fixed", zIndex: 60, top: 8, left: 8 }}>
        Skip to content
      </a>
      <SiteChrome />
      <main id="main">
        <Hero />
        {/* Checkpoint B sections follow here. */}
        <div id="contact" style={{ height: "120vh" }} />
      </main>
      <SmoothScroll />
    </>
  );
}
