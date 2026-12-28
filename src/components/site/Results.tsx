import { results, sentences } from "@/content/site";

// One hero figure, the rest as a ruled list. Figures are static text: never counted up.
export function Results() {
  const [top, ...rest] = results;
  return (
    <section id="results" className="res" aria-labelledby="res-title">
      <div className="wrap">
        <h2 id="res-title" className="res__title">
          What our clients have recovered
        </h2>

        <div className="res__top">
          <p className="res__figure">{top.figure}</p>
          <div className="res__top-meta">
            <p className="res__type">{top.type}</p>
            <p className="res__desc">{top.description}</p>
          </div>
        </div>

        <ul className="res__list">
          {rest.map((r) => (
            <li key={r.figure} className="res__row">
              <span className="res__row-figure">{r.figure}</span>
              <span className="res__row-type">{r.type}</span>
              <span className="res__row-desc">{r.description}</span>
            </li>
          ))}
        </ul>

        <p className="res__note">{sentences.resultsNote}</p>
      </div>
    </section>
  );
}
