import Image from "next/image";
import TrueFocus from "@/components/TrueFocus";
import { benefits, firm } from "@/content/site";

export function NoWinNoFee() {
  return (
    <section className="nwf" aria-labelledby="nwf-title">
      <div className="nwf__img" aria-hidden="true">
        <Image
          src="/sections/bg-gavel-dark-text-right.webp"
          alt=""
          width={2576}
          height={1100}
          sizes="(max-width: 767px) 200vw, 100vw"
          quality={65}
        />
      </div>
      <div className="nwf__inner wrap">
        <div className="nwf__text">
          {/* TrueFocus: gold frame, light blur, two cycles, then both phrases stay sharp. */}
          <h2 id="nwf-title" className="nwf__title">
            <TrueFocus
              sentence="No win.|No fee."
              separator="|"
              borderColor="#ECAC0A"
              blurAmount={2}
              borderWidth={2}
              cornerSize={14}
              animationDuration={0.6}
              pauseBetweenAnimations={0.9}
              cycles={2}
            />
          </h2>
          <ul className="nwf__list">
            {benefits.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <div className="nwf__actions">
            <a className="btn btn-gold" href={firm.phoneHref}>
              Call {firm.phoneDisplay}
            </a>
            <a className="btn btn-line" href="#contact">
              Free consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
