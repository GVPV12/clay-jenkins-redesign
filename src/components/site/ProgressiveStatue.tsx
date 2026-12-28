"use client";

import { useEffect, useRef } from "react";

export function ProgressiveStatue() {
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const image = imageRef.current;
    if (!image) return;

    const full = new Image();
    full.decoding = "async";
    full.onload = () => {
      image.src = "/hero/lady-justice-mobile-384.avif";
      image.classList.add("is-full");
    };
    full.src = "/hero/lady-justice-mobile-384.avif";

    return () => {
      full.onload = null;
    };
  }, []);

  return (
    <picture>
      <source media="(min-width: 768px)" srcSet="/hero/lady-justice-gold.webp" />
      <img
        ref={imageRef}
        data-speed="25"
        className="hero__statue"
        src="/hero/lady-justice-mobile-placeholder.avif"
        alt=""
        width={1140}
        height={2560}
        fetchPriority="high"
        decoding="sync"
      />
    </picture>
  );
}
