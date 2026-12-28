import Image from "next/image";
import { firm, practiceAreas } from "@/content/site";

export function PracticeAreas() {
  return (
    <section id="practice-areas" className="pa" aria-labelledby="pa-title">
      <div className="pa__bg" aria-hidden="true">
        <Image src="/sections/bg-library.webp" alt="" fill sizes="100vw" quality={60} />
      </div>
      <div className="pa__inner wrap">
        <div className="pa__head">
          <h2 id="pa-title" className="pa__title">
            What happened to you?
          </h2>
          {/* The firm's own line from its homepage. */}
          <p className="pa__lead">We represent victims in a wide variety of injury accident cases.</p>
        </div>
        <ul className="pa__list">
          {practiceAreas.map((a) => (
            <li key={a.path}>
              <a className="pa__link" href={firm.site + a.path}>
                <span className="pa__name">{a.name}</span>
                <span className="pa__arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
