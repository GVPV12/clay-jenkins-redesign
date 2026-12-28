"use client";

import { useCallback, useState } from "react";
import ReviewCarousel from "@/components/originkit/ui/review-carousel";
import { firm, reviews } from "@/content/site";

// Reviews are verbatim from CONTENT.md, in its suggested order.
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const onChange = useCallback((i: number) => setIndex(i), []);
  // The quote mark drifts a few pixels with each review.
  const dx = ((index * 7) % 5) - 2;
  const dy = ((index * 3) % 4) - 1.5;

  return (
    <section id="testimonials" className="tst" aria-labelledby="tst-title">
      <span className="tst__mark" aria-hidden="true" style={{ transform: `translate(${dx * 3}px, ${dy * 3}px)` }}>
        &ldquo;
      </span>
      <div className="wrap tst__inner">
        <h2 id="tst-title" className="tst__title">
          Clients, in their own words
        </h2>
        <p className="tst__rating">
          <span className="star" aria-hidden="true">
            ★
          </span>{" "}
          {firm.rating} from {firm.reviewCount} Google reviews
        </p>
        <ReviewCarousel items={reviews} onChange={onChange} />
      </div>
    </section>
  );
}
