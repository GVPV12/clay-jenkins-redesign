"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { ShaderSlot } from "./ShaderSlot";

// OriginKit sources (src/components/originkit), modified for this one site.
const loadRibbon = () => import("@/components/originkit/ui/ribbon-glow");
const loadHourglass = () => import("@/components/originkit/ui/glowing-hourglass-shaped");
const loadArc = () => import("@/components/originkit/ui/predictive-arc-04");
const RibbonGlow = dynamic(loadRibbon, { ssr: false });
const Hourglass = dynamic(loadHourglass, { ssr: false });
const PredictiveArc = dynamic(loadArc, { ssr: false });

// Still lazy (nothing in the first load), but once the page has loaded and the
// browser is idle, the shader code downloads so each one starts instantly.
export function ShaderPreload() {
  useEffect(() => {
    const run = () => {
      loadRibbon();
      loadHourglass();
      loadArc();
    };
    // typeof, not `in`: after an `in` test TypeScript narrows the else-branch window to never.
    const idle = (cb: () => void) => {
      if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(cb, { timeout: 2500 });
      else window.setTimeout(cb, 1200);
    };
    if (document.readyState === "complete") idle(run);
    else window.addEventListener("load", () => idle(run), { once: true });
  }, []);
  return null;
}

// Crowning the contact section. Brief: background #0A0A0A, baseColor #2A1C02,
// accentColor #ECAC0A, highlight #FFF3D1, speed 30.
export function ArcBg() {
  const reduce = useReducedMotion();
  return (
    <ShaderSlot className="fx-layer fx-arc">
      <PredictiveArc
        background="#0A0A0A"
        baseColor="#2A1C02"
        accentColor="#ECAC0A"
        highlight="#FFF3D1"
        speed={reduce ? 0 : 30}
        style={{ minWidth: 0, minHeight: 0, width: "100%", height: "100%" }}
      />
    </ShaderSlot>
  );
}

function useReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    const u = () => setReduce(q.matches);
    u();
    q.addEventListener("change", u);
    return () => q.removeEventListener("change", u);
  }, []);
  return reduce;
}

// Behind the two-lawyers sentence. Brief: background #0A0A0A, color1 #ECAC0A,
// color2 #6B4A05, speed 20, hover 30, 45% opacity, masked dark behind the text.
export function RibbonGlowBg() {
  const reduce = useReducedMotion();
  return (
    <ShaderSlot className="fx-layer fx-ribbon">
      <RibbonGlow
        background="#0A0A0A"
        color1="#ECAC0A"
        color2="#6B4A05"
        speed={reduce ? 0 : 20}
        hover={reduce ? 0 : 30}
        style={{ minWidth: 0, minHeight: 0, width: "100%", height: "100%" }}
      />
    </ShaderSlot>
  );
}

// Behind "1948". Brief: background #0A0A0A, baseColor #ECAC0A, accentColor
// #6B4A05, fringe 20, density 120, speed 20, hover 30. No red, no rainbow edges:
// the cool/violet fringe shares are off and its tint colours are gold.
export function HourglassBg() {
  return (
    <ShaderSlot className="fx-layer fx-hourglass">
      <Hourglass
        background="#0A0A0A"
        baseColor="#ECAC0A"
        accentColor="#6B4A05"
        fringe={20}
        density={120}
        speed={20}
        {...({ hover: 30 } as object)}
        advanced={{
          cyanShare: 0,
          violetShare: 0,
          violetColor: "#ECAC0A",
          midColor: "#6B4A05",
          hazeColor: "#3A2708",
        }}
        style={{ width: "100%", height: "100%" }}
      />
    </ShaderSlot>
  );
}
