import { firm } from "@/content/site";
import { HeroParallax } from "./HeroParallax";

const who = "Personal injury lawyers in Waxahachie, Ellis County";

export function Hero() {
  return (
    <section id="top" className="hero" data-hero aria-labelledby="hero-title">
      <div className="hero__glow" aria-hidden="true" />

      <div className="hero__clouds-back" aria-hidden="true">
        <img
          data-speed="45"
          src="/hero/clouds-back.webp"
          alt=""
          width={1920}
          height={717}
          loading="eager"
          decoding="async"
          fetchPriority="low"
        />
      </div>

      <div className="hero__head" data-speed="60">
        <h1 id="hero-title" className="hero__title">
          <span className="t-line t-1">
            Fighting for<span className="t-desk"> you</span>{" "}
          </span>
          <span className="t-line t-2">
            <span className="t-phone">you </span>
            <span className="t-since">since</span>
            <span className="t-gap"> </span>
            <span className="t-year">1948</span>
          </span>
        </h1>
        <p className="hero__who hero__who--phone">{who}</p>
      </div>

      <div className="hero__statue-area" aria-hidden="true">
        <picture>
          <source
            media="(max-width: 767px)"
            srcSet="/hero/lady-justice-mobile-384.avif 384w, /hero/lady-justice-mobile-576.avif 576w"
            sizes="55vw"
            type="image/avif"
          />
          <source
            media="(max-width: 767px)"
            srcSet="/hero/lady-justice-mobile-384.webp 384w"
            sizes="55vw"
            type="image/webp"
          />
          <img
            data-speed="25"
            className="hero__statue"
            src="/hero/lady-justice-gold.webp"
            alt=""
            width={1140}
            height={2560}
            fetchPriority="high"
            decoding="sync"
          />
        </picture>
      </div>

      <div className="hero__clouds-front" aria-hidden="true">
        <img
          data-speed="-10"
          src="/hero/clouds-front.webp"
          alt=""
          width={2576}
          height={986}
          loading="eager"
          decoding="async"
          fetchPriority="low"
        />
        {/* Patch: the same image shifted 25% left, masked to a soft oval, so
            solid cloud covers the dark-rimmed holes that sit behind her hips. */}
        <img
          data-speed="-10"
          className="hero__clouds-patch"
          src="/hero/clouds-front.webp"
          alt=""
          width={2576}
          height={986}
          loading="eager"
          decoding="async"
          fetchPriority="low"
        />
      </div>

      <div className="hero__fade" aria-hidden="true" />

      <div className="hero__foot">
        <div className="hero__trust">
          <p className="hero__who hero__who--desk">{who}.</p>
          <p className="hero__rating">
            <span className="star" aria-hidden="true">
              ★
            </span>
            {firm.rating} from {firm.reviewCount} Google reviews
          </p>
          <p className="hero__nowin">No win. No fee.</p>
        </div>
        <div className="hero__actions">
          <p className="hero__nowin">No win. No fee.</p>
          <a className="btn btn-gold" href={firm.phoneHref}>
            Call {firm.phoneDisplay}
          </a>
          <a className="btn btn-line" href="#contact">
            Free consultation
          </a>
        </div>
      </div>

      <HeroParallax />
    </section>
  );
}
