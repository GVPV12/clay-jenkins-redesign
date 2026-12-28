import { seals } from "@/content/site";

// The four seals from clayjenkins.com, untouched, at one visual height. No marquee.
export function TrustStrip() {
  return (
    <section className="trust" aria-label="Awards and ratings">
      <ul className="trust__list wrap">
        {seals.map((s) => (
          <li key={s.src}>
            <img src={s.src} alt={s.alt} loading="lazy" decoding="async" />
          </li>
        ))}
      </ul>
    </section>
  );
}
