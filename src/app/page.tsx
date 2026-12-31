import { CallBar } from "@/components/site/CallBar";
import { Contact } from "@/components/site/Contact";
import { Hero } from "@/components/site/Hero";
import { BrandLoader } from "@/components/site/BrandLoader";
import { NoWinNoFee } from "@/components/site/NoWinNoFee";
import { People } from "@/components/site/People";
import { PracticeAreas } from "@/components/site/PracticeAreas";
import { Results } from "@/components/site/Results";
import { ShaderPreload } from "@/components/site/Shaders";
import { SiteChrome } from "@/components/site/SiteChrome";
import { Testimonials } from "@/components/site/Testimonials";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { TrustStrip } from "@/components/site/TrustStrip";

export default function Home() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href="/hero/lady-justice-mobile-gold-exact-320-q.png"
        type="image/png"
        media="(max-width: 767px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href="/hero/lady-justice-gold.webp"
        fetchPriority="high"
        media="(min-width: 768px)"
      />
      <link
        rel="preload"
        as="image"
        href="/hero/clouds-back.webp"
        fetchPriority="low"
      />
      <link
        rel="preload"
        as="image"
        href="/hero/clouds-front.webp"
        fetchPriority="low"
      />
      <a className="sr-only-focusable btn btn-gold skip-link" href="#main">
        Skip to content
      </a>
      <SiteChrome />
      <main id="main">
        <Hero />
        <TrustStrip />
        <PracticeAreas />
        <Results />
        <People />
        <NoWinNoFee />
        <Testimonials />
        <Contact />
      </main>
      <CallBar />
      <SmoothScroll />
      <ShaderPreload />
      <BrandLoader />
    </>
  );
}
