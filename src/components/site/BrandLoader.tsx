"use client";

import { useEffect, useRef, useState } from "react";

const SEEN = "cj-loader-seen";
const CAP_MS = 600; // hard cap, including the fade
const FADE_MS = 150; // fast handoff between loader and settled hero
const MIN_MS = 300; // enough to register; not enough to obscure the LCP
const PCT_AFTER_MS = 400; // the percentage only shows when loading is actually slow

// Replaces the HeatmapLogo loader: no WebGL, no extra download during the first
// second (the LCP window). The original logo mark, untouched, fades in; a gold
// hairline fills with the real loading of the hero fonts and images; the
// percentage appears only if that takes longer than 0.4s. Once per session.
// A CSS animation enforces the 1.5s cap even if JavaScript never runs.
export function BrandLoader() {
  const [pct, setPct] = useState(0);
  const [showPct, setShowPct] = useState(false);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);
  const allLoaded = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(max-width: 767px), (max-aspect-ratio: 1/1)").matches) {
      const timer = window.setTimeout(() => setGone(true), 0);
      return () => window.clearTimeout(timer);
    }

    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN) === "1";
      sessionStorage.setItem(SEEN, "1");
    } catch {}
    if (seen) {
      const timer = window.setTimeout(() => setGone(true), 0);
      return () => window.clearTimeout(timer);
    }

    const start = performance.now();
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      setDone(true);
      document.documentElement.classList.add("hero-settle");
      window.setTimeout(() => setGone(true), FADE_MS);
    };

    const imgs = Array.from(document.querySelectorAll<HTMLImageElement>(".hero__statue"));
    const tasks: Promise<unknown>[] = [
      document.fonts.ready,
      ...imgs.map((img) =>
        img.complete
          ? Promise.resolve()
          : new Promise((r) => {
              img.addEventListener("load", r, { once: true });
              img.addEventListener("error", r, { once: true });
            }),
      ),
    ];
    let count = 0;
    tasks.forEach((t) =>
      t.then(() => {
        count += 1;
        setPct(Math.round((count / tasks.length) * 100));
        if (count === tasks.length) {
          allLoaded.current = true;
          window.setTimeout(finish, Math.max(120, MIN_MS - (performance.now() - start)));
        }
      }),
    );

    const pctTimer = window.setTimeout(() => {
      if (!allLoaded.current) setShowPct(true);
    }, PCT_AFTER_MS);
    const cap = window.setTimeout(finish, MIN_MS);
    return () => {
      window.clearTimeout(cap);
      window.clearTimeout(pctTimer);
    };
  }, []);

  if (gone) return null;

  return (
    <div className={`bl${done ? " is-done" : ""}`} role="status" aria-label="Loading the page">
      <img className="bl__mark" src="/logo-mark.svg" alt="" width={62} height={59} />
      <span className="bl__line" aria-hidden="true">
        <span className="bl__fill" style={{ transform: `scaleX(${pct / 100})` }} />
      </span>
      <span className="bl__pct" aria-hidden="true" data-show={showPct || undefined}>
        {pct}%
      </span>
    </div>
  );
}
