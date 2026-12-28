"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

// CLAUDE.md: at most one WebGL canvas drawing at a time; lazy-load each one,
// pause it off screen, release it on unmount. Every slot reports how much of it
// is on screen; only the most visible one mounts its shader. The others unmount
// (which releases their WebGL context) and show their CSS fallback instead.
const ratios = new Map<string, number>();
const listeners = new Set<() => void>();
let activeId: string | null = null;

function pick() {
  let best: string | null = null;
  let max = 0.08;
  for (const [id, r] of ratios) if (r > max) [best, max] = [id, r];
  if (best !== activeId) {
    activeId = best;
    listeners.forEach((l) => l());
  }
}

export function ShaderSlot({ children, className }: { children: ReactNode; className?: string }) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onPick = () => setActive(activeId === id);
    listeners.add(onPick);
    const io = new IntersectionObserver(
      ([e]) => {
        ratios.set(id, e.isIntersecting ? e.intersectionRatio : 0);
        pick();
      },
      // A quarter screen of look-ahead: the shader mounts before its section
      // arrives, so it is already drawing when it scrolls into view.
      { threshold: Array.from({ length: 21 }, (_, i) => i / 20), rootMargin: "25% 0px 25% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      ratios.delete(id);
      listeners.delete(onPick);
      pick();
    };
  }, [id]);

  return (
    <div ref={ref} className={className} aria-hidden="true">
      {active && children}
    </div>
  );
}
