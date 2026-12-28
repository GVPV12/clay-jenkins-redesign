import { firm, sentences } from "@/content/site";
import { Hero } from "@/components/site/Hero";
import { Loader } from "@/components/site/Loader";
import { NoWinNoFee } from "@/components/site/NoWinNoFee";
import { People } from "@/components/site/People";
import { PracticeAreas } from "@/components/site/PracticeAreas";
import { Results } from "@/components/site/Results";
import { SiteChrome } from "@/components/site/SiteChrome";
import { Testimonials } from "@/components/site/Testimonials";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { TrustStrip } from "@/components/site/TrustStrip";

export default function Home() {
  return (
    <>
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
        {/* The full contact section waits for predictive-arc-04. This keeps #contact working. */}
        <section id="contact" className="contact-temp" aria-labelledby="contact-title">
          <div className="wrap">
            <h2 id="contact-title" className="contact-temp__title">
              {sentences.formTitle}
            </h2>
            <a className="btn btn-gold" href={firm.phoneHref}>
              Call {firm.phoneDisplay}
            </a>
          </div>
        </section>
      </main>
      <SmoothScroll />
      <Loader />
    </>
  );
}
