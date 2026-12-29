"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { ShaderSlot } from "./ShaderSlot";

// OriginKit sources (src/components/originkit), modified for this one site.
const loadArc = () => import("@/components/originkit/ui/predictive-arc-04");
const PredictiveArc = dynamic(loadArc, { ssr: false });

// Keep the shader chunks out of the first load, but download them as soon as
// the page load completes. They remain cached and are only mounted when their
// section is visible.
export function ShaderPreload() {
  useEffect(() => {
    const run = () => {
      loadArc();
    };
    if (document.readyState === "complete") run();
    else window.addEventListener("load", run, { once: true });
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


