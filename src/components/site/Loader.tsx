"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// WebGL halo, loaded lazily and released when the loader unmounts.
const HeatmapLogo = dynamic(() => import("@/components/ui/heatmap-logo").then((m) => m.HeatmapLogo), {
  ssr: false,
});

const SEEN = "cj-loader-seen";
const CAP_MS = 1500; // hard cap from when the loader appears, including the 300ms fade
const MIN_MS = 1000; // long enough to register the mark and halo, never longer than the cap
const FADE_MS = 300;

// Once per session. The hero is already in the HTML behind it. The percentage
// follows real loading of the hero fonts and images; at 1.5s it leaves no matter
// what (and a CSS animation enforces the same cap if JavaScript never runs).
export function Loader() {
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    // Test-only: ?hold-loader keeps it on screen so the halo can be checked.
    // Normal visits never see this; the 1.5s cap applies to them as written.
    if (new URLSearchParams(window.location.search).has("hold-loader")) {
      setHeld(true);
      setPct(100);
      return;
    }
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN) === "1";
      sessionStorage.setItem(SEEN, "1");
    } catch {}
    if (seen) {
      setGone(true);
      return;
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
        // Everything loaded: leave once the minimum time has passed.
        if (count === tasks.length) window.setTimeout(finish, Math.max(120, MIN_MS - (performance.now() - start)));
      }),
    );

    // Hard cap, counted from when the loader appears (the CSS animation enforces the same).
    const cap = window.setTimeout(finish, CAP_MS - FADE_MS);
    return () => window.clearTimeout(cap);
  }, []);

  if (gone) return null;

  return (
    <div
      className={`loader${done ? " is-done" : ""}${held ? " is-held" : ""}`}
      role="status"
      aria-label="Loading the page"
    >
      <div className="loader__mark">
        <div className="loader__halo">
          <HeatmapLogo
            image="/logo-mark.svg"
            glow={0.8}
            // The brief says "transparent"; the shader rejects that keyword
            // ("Unsupported color format") and paints grey. Same value as hex:
            background="#00000000"
            colors={["#2A1C02", "#6B4A05", "#B47F08", "#ECAC0A", "#FFD667"]}
            className="h-full w-full"
          />
        </div>
        {/* The mark in its own colour, on top of the halo, never tinted. */}
        <img className="loader__logo" src="/logo-mark.svg" alt="" width={62} height={59} />
      </div>
      <p className="loader__pct" aria-hidden="true">
        {pct}%
      </p>
    </div>
  );
}
