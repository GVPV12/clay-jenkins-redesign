import Image from "next/image";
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
          {/* TrueFocus replaces this heading's styling at checkpoint D. */}
          <h2 id="nwf-title" className="nwf__title">
            <span>No win.</span> <span>No fee.</span>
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
