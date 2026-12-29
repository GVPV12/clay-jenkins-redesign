"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

// WebGL halo: still its own chunk (lazy), but the request starts as soon as this
// module runs, in parallel with hydration, so the shader is ready while the
// loader is on screen. Released when the loader unmounts.
const haloModule = typeof window !== "undefined" ? import("@/components/ui/heatmap-logo") : null;
const HeatmapLogo = dynamic(() => (haloModule ?? import("@/components/ui/heatmap-logo")).then((m) => m.HeatmapLogo), {
  ssr: false,
});

const SEEN = "cj-loader-seen";
const CAP_MS = 1500; // hard cap from when the loader appears, including the fade
const MIN_MS = 1200; // long enough for the halo to show; MIN + FADE stays within the cap
const FADE_MS = 300;
const PCT_AFTER_MS = 400; // the percentage only appears if loading is actually slow

// Once per session. The hero is already in the HTML behind it. The percentage
// follows real loading of the hero fonts and images, but only shows when loading
// takes longer than 0.4s, and then counts smoothly instead of jumping. A CSS
// halo shows from the first frame; the WebGL halo fades in over it when ready.
export function Loader() {
  const [pct, setPct] = useState(0);
  const [shown, setShown] = useState(0); // the number on screen, eased toward pct
  const [showPct, setShowPct] = useState(false);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);
  const [held, setHeld] = useState(false);
  const allLoaded = useRef(false);
  // Grecia's exception (loader only): the full HeatmapLogo effect shows, the mark
  // itself heated. The original mark stays underneath as the fallback and fades
  // out once the shader code has arrived and had a moment to draw.
  const [haloReady, setHaloReady] = useState(false);
  useEffect(() => {
    let t = 0;
    (haloModule ?? import("@/components/ui/heatmap-logo")).then(() => {
      t = window.setTimeout(() => setHaloReady(true), 250);
    });
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    // Test-only: ?hold-loader keeps it on screen so the halo can be checked.
    if (new URLSearchParams(window.location.search).has("hold-loader")) {
      const timer = window.setTimeout(() => {
        setHeld(true);
        setPct(100);
      }, 0);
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
      window.setTimeout(() => setGone(true), FADE_MS);
    };

    const imgs = Array.from(document.querySelectorAll<HTMLImageElement>("[data-hero] img"));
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
    const cap = window.setTimeout(finish, CAP_MS - FADE_MS);
    return () => {
      window.clearTimeout(cap);
      window.clearTimeout(pctTimer);
    };
  }, []);

  // Ease the visible number toward the real one (about 250ms per change).
  useEffect(() => {
    if (!showPct) return;
    let raf = 0;
    const from = shown;
    const t0 = performance.now();
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / 250);
      setShown(Math.round(from + (pct - from) * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pct, showPct]);

  if (gone) return null;

  return (
    <div
      className={`loader${done ? " is-done" : ""}${held ? " is-held" : ""}`}
      role="status"
      aria-label="Loading the page"
    >
      <div className="loader__mark">
        {/* CSS halo from the first frame (the WebGL fallback). */}
        <div className="loader__glow" aria-hidden="true" />
        <div className="loader__halo">
          <HeatmapLogo
            image="/logo-mark.svg"
            // 0.8 (the brief) let the glow swallow the mark once it is heated
            // itself; 0.3 keeps a soft halo while the mark stays readable.
            glow={0.3}
            // The brief says "transparent"; the shader rejects that keyword
            // ("Unsupported color format") and paints grey. Same value as hex:
            background="#00000000"
            // Grecia: keep the logo's own colours. Chosen from six variants side by
            // side (proof/loader/halo-variants.png, "F"): golds only, so even the
            // coolest part of the mark stays gold and the column and CJ read clearly.
            colors={["#B47F08", "#ECAC0A", "#ECAC0A", "#F4BF3A", "#FFD667"]}
            className="h-full w-full"
          />
        </div>
        {/* Fallback: the mark in its own colour until the heated version is ready. */}
        <img
          className="loader__logo"
          data-hidden={haloReady || undefined}
          src="/logo-mark.svg"
          alt=""
          width={62}
          height={59}
        />
      </div>
      <p className="loader__pct" aria-hidden="true" data-show={showPct || held || undefined}>
        {held ? pct : shown}%
      </p>
    </div>
  );
}
