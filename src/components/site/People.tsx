import Image from "next/image";
import { firm, lawyers, sentences } from "@/content/site";
import ScrollTextHighlight from "@/components/originkit/ui/scroll-text-highlight";

// Team photo (the firm's current hero image), the two named lawyers, then the
// two-lawyers sentence and 1948. Ribbon Glow and the Hourglass shader go behind
// those two blocks once the OriginKit files arrive; until then, CSS fallbacks.
export function People() {
  return (
    <section id="lawyers" className="ppl" aria-labelledby="ppl-title">
      <figure className="ppl__team">
        <Image
          src="/firm/team.jpg"
          alt="The Clay Jenkins & Associates team"
          width={1920}
          height={1280}
          sizes="100vw"
          quality={75}
        />
      </figure>

      <div className="ppl__intro wrap">
        <h2 id="ppl-title" className="ppl__title">
          Who you will work with
        </h2>
        <ul className="ppl__lawyers">
          {lawyers.map((l) => (
            <li key={l.name} className="ppl__lawyer">
              <a href={l.href} className="ppl__lawyer-link">
                <span className="ppl__photo">
                  <Image src={l.photo} alt={l.name} width={800} height={1200} sizes="(max-width: 767px) 50vw, 22vw" quality={75} />
                </span>
                <span className="ppl__name">{l.name}</span>
                <span className="ppl__bio">Read the bio</span>
              </a>
            </li>
          ))}
        </ul>
        {/* The direct line, so the column under the heading does the page's job. */}
        <div className="ppl__reach">
          <p className="ppl__reach-line">{firm.callLine}.</p>
          <a className="ppl__reach-phone" href={firm.phoneHref}>
            {firm.phoneDisplay}
          </a>
          <address className="ppl__reach-addr">
            {firm.address[0]}, {firm.address[1]}
          </address>
          <p className="ppl__reach-es">{firm.spanish}</p>
        </div>
      </div>

      <div className="ppl__two" data-fx="ribbon-glow">
        <img
          className="ppl__two-image"
          src="/sections/two-lawyers-unsplash.webp"
          alt=""
          width={1200}
          height={800}
          loading="lazy"
          decoding="async"
          aria-hidden="true"
        />
        {/* Scrubbed, by word, dim #4A443A to --bone (brief). */}
        <div className="ppl__two-text wrap">
          <ScrollTextHighlight
            text={sentences.twoLawyers}
            splitBy="words"
            scrub
            dimColor="#4A443A"
            highlightColor="#F4EFE6"
            scrollStart="top 80%"
            scrollEnd="bottom 45%"
            font={{
              fontFamily: "var(--font-bodoni), Georgia, serif",
              fontWeight: 500,
              fontVariationSettings: '"opsz" 30',
              fontSize: "inherit",
              lineHeight: "inherit",
            }}
          />
        </div>
      </div>

      <div className="ppl__since" data-fx="hourglass">
        <div className="ppl__since-inner wrap">
          <p className="ppl__year" aria-hidden="true">
            1948
          </p>
          <p className="ppl__founding">{sentences.founding}</p>
        </div>
      </div>
    </section>
  );
}
