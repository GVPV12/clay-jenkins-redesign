/* eslint-disable */
// Originkit — props baked into the default export.
"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type FontStyle = React.CSSProperties;

type SplitBy = "characters" | "words";

type ScrollPosition =
    | "top top"
    | "top center"
    | "top bottom"
    | "center top"
    | "center center"
    | "center bottom"
    | "bottom top"
    | "bottom center"
    | "bottom bottom";

type ScrollHighlightProps = {
    text?: string;
    font?: FontStyle;

    dimColor?: string;
    highlightColor?: string;

    splitBy?: SplitBy;
    scrollStart?: ScrollPosition;
    scrollEnd?: ScrollPosition;
    scrub?: boolean;
};

const CHAR_STAGGER = 0.03;
const WORD_STAGGER = 0.1;

function __OriginkitBase_ScrollHighlight({
    text = "Every word in this paragraph will light up as you scroll through it.",

    // Project defaults (CLAUDE.md tokens): Bodoni, dim #4A443A to --bone.
    font = {
        fontFamily: "var(--font-bodoni), Georgia, serif",
        fontWeight: 500,
        fontVariationSettings: '"opsz" 30',
        lineHeight: 1.12,
    },

    dimColor = "#4A443A",
    highlightColor = "#F4EFE6",

    splitBy = "words",
    scrollStart = "top center",
    scrollEnd = "bottom center",
    scrub = true,
}: ScrollHighlightProps) {
    const containerRef = useRef<HTMLParagraphElement>(null);
    const words = text.trim().split(/\s+/).filter(Boolean);
    const chars = Array.from(text);
    const stagger = splitBy === "characters" ? CHAR_STAGGER : WORD_STAGGER;

    useEffect(() => {
        const paragraph = containerRef.current;
        if (!paragraph) return;

        const targets = paragraph.querySelectorAll(
            splitBy === "characters" ? ".char" : ".word"
        );

        // Reduced motion: no scroll effect, every word fully lit.
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            gsap.set(targets, { color: highlightColor });
            return;
        }

        const ctx = gsap.context(() => {
            gsap.set(targets, {
                color: dimColor,
            });

            gsap.to(targets, {
                color: highlightColor,
                stagger,
                scrollTrigger: {
                    trigger: paragraph,
                    start: scrollStart,
                    end: scrollEnd,
                    scrub,
                },
            });
        }, paragraph);

        return () => ctx.revert();
    }, [
        text,
        dimColor,
        highlightColor,
        splitBy,
        stagger,
        scrollStart,
        scrollEnd,
        scrub,
    ]);

    return (
        // The demo's 100dvh padding above and below is removed: it sits in a section.
        <div>
            <p
                ref={containerRef}
                className="scroll-text-highlight"
                style={{
                    margin: 0,
                    display: "inline-block",
                    whiteSpace: "pre-wrap",
                    "--scroll-highlight-dim": dimColor,
                    "--scroll-highlight-highlight": highlightColor,
                    ...font,
                } as React.CSSProperties}
            >
                {splitBy === "characters"
                    ? chars.map((char, index) => (
                          <span
                              key={`${char}-${index}`}
                              className="char"
                              style={{
                                  display: "inline-block",
                              }}
                          >
                              {char === " " ? "\u00A0" : char}
                          </span>
                      ))
                    : words.map((word, index) => (
                          <React.Fragment key={`${word}-${index}`}>
                              <span
                                  className="word"
                                  style={{
                                      display: "inline-block",
                                  }}
                              >
                                  {word}
                              </span>
                              {index < words.length - 1 ? " " : null}
                          </React.Fragment>
                      ))}
            </p>
        </div>
    );
}

const __originkitPresetProps = {
  "text": "Every detail matters. Small interactions shape perception, build trust, and transform ordinary experiences into memorable ones.",
  "scrub": true,
  "splitBy": "words",
  "dimColor": "#4A443A",
  "scrollEnd": "bottom center",
  "scrollStart": "top center",
  "highlightColor": "#F4EFE6"
};

export default function ScrollHighlight(props: Record<string, unknown>) {
  return <__OriginkitBase_ScrollHighlight {...({ ...__originkitPresetProps, ...props } as unknown as import("react").ComponentProps<typeof __OriginkitBase_ScrollHighlight>)} />;
}
