"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Layered scroll parallax: each [data-speed] layer moves to its final yPercent
// (a share of its own height) while the hero scrolls out. No pinning.
// Phones and portrait screens get half the travel. Reduced motion: none.
export function HeroParallax() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    if (!hero) return;
    const layers = Array.from(hero.querySelectorAll<HTMLElement>("[data-speed]"));

    const mm = gsap.matchMedia();
    mm.add(
      {
        desktop: "(min-width: 768px) and (min-aspect-ratio: 1/1)",
        reduce: "(prefers-reduced-motion: reduce)",
      },
      (ctx) => {
        const { desktop, reduce } = ctx.conditions as { desktop: boolean; reduce: boolean };
        if (reduce) return;
        const factor = desktop ? 0.18 : 0.1;
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
        layers.forEach((el) => {
          tl.fromTo(el, { yPercent: 0 }, { yPercent: Number(el.dataset.speed) * factor }, 0);
        });
      },
    );
    return () => mm.revert();
  }, []);

  return null;
}
