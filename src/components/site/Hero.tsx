import Image from "next/image";
import { firm } from "@/content/site";
import { HeroParallax } from "./HeroParallax";

const who = "Personal injury lawyers in Waxahachie, Ellis County";

export function Hero() {
  return (
    <section id="top" className="hero" data-hero aria-labelledby="hero-title">
      <div className="hero__glow" aria-hidden="true" />

      <div className="hero__clouds-back" aria-hidden="true">
        <Image
          data-speed="45"
          src="/hero/clouds-back.webp"
          alt=""
          width={1920}
          height={717}
          // Lighthouse (mobile) found this the LCP element: lazy, and fetched at
          // 3840px. It is soft (55%, masked), so a smaller file looks the same.
          sizes="(max-width: 767px) 160vw, 110vw"
          quality={55}
          loading="eager"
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
        <Image
          data-speed="25"
          className="hero__statue"
          src="/hero/lady-justice-gold.webp"
          alt=""
          width={1140}
          height={2560}
          sizes="(max-width: 767px) 55vw, 25vw"
          preload
          fetchPriority="high"
          // 60 (was 80): a smaller LCP download on phones, no visible difference
          // at this size on a dark ground (Lighthouse mobile, LCP work).
          quality={60}
        />
      </div>

      <div className="hero__clouds-front" aria-hidden="true">
        <Image
          data-speed="-10"
          src="/hero/clouds-front.webp"
          alt=""
          width={2576}
          height={986}
          sizes="(max-width: 767px) 180vw, 120vw"
          quality={60}
          loading="eager"
        />
        {/* Patch: the same image shifted 25% left, masked to a soft oval, so
            solid cloud covers the dark-rimmed holes that sit behind her hips. */}
        <Image
          data-speed="-10"
          className="hero__clouds-patch"
          src="/hero/clouds-front.webp"
          alt=""
          width={2576}
          height={986}
          sizes="(max-width: 767px) 180vw, 120vw"
          quality={60}
          loading="eager"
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
