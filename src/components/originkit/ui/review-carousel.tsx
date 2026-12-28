/* eslint-disable */
// Adapted from Originkit's button-carousel (KlarnaCarousel) for this project.
// Kept: the curved strip of round buttons and its eased travel, the swap of the
// main panel. Changed: the image is replaced by the review text; the buttons
// hold initials (active one gold, black text); real <button>s; arrow keys and
// swipe; aria-live; the panel reserves the height of the longest review; no
// default items (the stock photos and names are removed). No autoplay.
"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

export interface ReviewItem {
    initials: string;
    name: string;
    text: string;
}

interface ReviewCarouselProps {
    items: ReviewItem[];
    buttonCount?: number;
    buttonSize?: number;
    curve?: number;
    gap?: number;
    onChange?: (index: number) => void;
}

const modIdx = (i: number, n: number) => ((i % n) + n) % n;
const easeCubicInOut = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

export default function ReviewCarousel({ items, buttonCount = 7, buttonSize = 52, curve = 5, gap = 22, onChange }: ReviewCarouselProps) {
    const M = items.length;
    const posRef = useRef(0);
    const [pos, setPos] = useState(0);
    const rafRef = useRef<number | null>(null);
    const animRef = useRef({ startPos: 0, targetPos: 0, startTime: 0 });
    const [dir, setDir] = useState(1);
    const active = modIdx(Math.round(pos), M);

    // Strip geometry, as in the original.
    const half = Math.floor(Math.min(Math.max(1, buttonCount), M) / 2);
    const buffer = half + 1;
    const t = Math.max(0.0001, Math.min(10, curve) / 10);
    const step = buttonSize + gap;
    const dPsi = ((Math.PI * 2) / M) * t;
    const R = step / (2 * Math.sin(dPsi / 2));
    const baseTop = buttonSize * 0.9;
    const fadeInner = Math.max(0, half - 0.4);
    const fadeEnd = half + 0.6;
    const maxPsi = Math.min(Math.PI, fadeEnd * dPsi);
    const stripHeight = baseTop + R * (1 - Math.cos(maxPsi)) + buttonSize / 2 + 16;

    const select = useCallback(
        (itemIdx: number) => {
            const current = modIdx(Math.round(posRef.current), M);
            if (itemIdx === current) return;
            let delta = itemIdx - Math.round(posRef.current);
            delta = ((delta % M) + M) % M;
            if (delta > M / 2) delta -= M;
            setDir(Math.sign(delta));
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
            const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            animRef.current = { startPos: posRef.current, targetPos: posRef.current + delta, startTime: performance.now() };
            const DURATION = reduce ? 1 : 320;
            const tick = (now: number) => {
                const { startPos, targetPos, startTime } = animRef.current;
                const p = Math.min(1, (now - startTime) / DURATION);
                posRef.current = startPos + (targetPos - startPos) * easeCubicInOut(p);
                setPos(posRef.current);
                if (p < 1) rafRef.current = requestAnimationFrame(tick);
                else {
                    posRef.current = targetPos;
                    setPos(targetPos);
                    rafRef.current = null;
                }
            };
            rafRef.current = requestAnimationFrame(tick);
        },
        [M]
    );

    useEffect(() => () => {
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
    }, []);

    useEffect(() => {
        onChange?.(active);
    }, [active, onChange]);

    const onKey = (e: KeyboardEvent) => {
        if (e.key === "ArrowRight") {
            e.preventDefault();
            select(modIdx(active + 1, M));
        } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            select(modIdx(active - 1, M));
        }
    };

    // Drag or swipe the review (mouse, pen or finger): it follows the pointer,
    // and past 60px it moves one step; otherwise it springs back.
    const swipe = useRef<{ x: number; y: number; id: number } | null>(null);
    const [drag, setDrag] = useState(0);
    const onDown = (e: PointerEvent) => {
        if (e.button !== 0) return;
        swipe.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
        (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
        const s = swipe.current;
        if (!s || s.id !== e.pointerId) return;
        const dx = e.clientX - s.x;
        if (Math.abs(dx) > Math.abs(e.clientY - s.y)) setDrag(Math.max(-120, Math.min(120, dx)));
    };
    const onUp = (e: PointerEvent) => {
        const s = swipe.current;
        swipe.current = null;
        setDrag(0);
        if (!s) return;
        const dx = e.clientX - s.x;
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(e.clientY - s.y)) select(modIdx(active + (dx < 0 ? 1 : -1), M));
    };
    const go = (d: number) => select(modIdx(active + d, M));

    const center = Math.round(pos);
    const renderItems: number[] = [];
    const seen = new Set<number>();
    for (let s = -buffer; s <= buffer; s++) {
        const idx = modIdx(center + s, M);
        if (!seen.has(idx)) {
            seen.add(idx);
            renderItems.push(idx);
        }
    }
    const slotOf = (i: number) => {
        let s = (i - pos) % M;
        if (s > M / 2) s -= M;
        if (s < -M / 2) s += M;
        return s;
    };
    const slotStyle = (slot: number) => {
        const angle = slot * dPsi;
        const abs = Math.abs(slot);
        const depth = Math.max(0, 1 - (0.45 * abs) / Math.max(1, half));
        return {
            x: R * Math.sin(angle),
            y: R * (1 - Math.cos(angle)),
            deg: (angle * 180) / Math.PI,
            scale: 0.6 + 0.4 * depth,
            opacity: abs <= fadeInner ? 1 : abs >= fadeEnd ? 0 : 1 - (abs - fadeInner) / (fadeEnd - fadeInner),
            zIndex: Math.round(depth * 100) + (abs < 0.5 ? 100 : 0),
            hidden: abs >= fadeEnd - 0.05,
        };
    };

    const variants = {
        enter: (d: number) => ({ x: d * 60, opacity: 0 }),
        center: { x: 0, opacity: 1 },
        exit: (d: number) => ({ x: -d * 60, opacity: 0 }),
    };

    return (
        <MotionConfig reducedMotion="user">
            <div className="rc" role="group" aria-roledescription="carousel" aria-label="Client reviews" onKeyDown={onKey}>
                <div className="rc__stage">
                <button type="button" className="rc__arrow rc__arrow--prev" aria-label="Previous review" onClick={() => go(-1)}>
                    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
                </button>
                <div
                    className="rc__panel"
                    data-dragging={drag !== 0 || undefined}
                    style={{ transform: drag ? `translateX(${drag * 0.6}px)` : undefined }}
                    onPointerDown={onDown}
                    onPointerMove={onMove}
                    onPointerUp={onUp}
                    onPointerCancel={onUp}
                >
                    {/* Every review, invisible, in one grid cell: the panel takes the
                        height of the longest one, so nothing jumps when it changes. */}
                    {items.map((it, i) => (
                        <figure key={`size-${i}`} className="rc__item rc__sizer" aria-hidden="true">
                            <blockquote className="rc__text">{it.text}</blockquote>
                            <figcaption className="rc__name">{it.name}</figcaption>
                        </figure>
                    ))}
                    <div className="rc__live" aria-live="polite" aria-atomic="true">
                        <AnimatePresence mode="popLayout" initial={false} custom={dir}>
                            <motion.figure
                                key={active}
                                className="rc__item"
                                custom={dir}
                                variants={variants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                            >
                                <blockquote className="rc__text">{items[active].text}</blockquote>
                                <figcaption className="rc__name">{items[active].name}</figcaption>
                            </motion.figure>
                        </AnimatePresence>
                    </div>
                </div>
                <button type="button" className="rc__arrow rc__arrow--next" aria-label="Next review" onClick={() => go(1)}>
                    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
                </button>
                </div>

                <div className="rc__strip" style={{ height: stripHeight }}>
                    {renderItems.map((i) => {
                        const st = slotStyle(slotOf(i));
                        const isActive = i === active;
                        return (
                            <div
                                key={i}
                                className="rc__slot"
                                style={{
                                    top: baseTop,
                                    marginLeft: -buttonSize / 2,
                                    marginTop: -buttonSize / 2,
                                    width: buttonSize,
                                    height: buttonSize,
                                    transform: `translate(${st.x}px, ${st.y}px) rotate(${st.deg}deg) scale(${st.scale})`,
                                    opacity: st.opacity,
                                    zIndex: st.zIndex,
                                }}
                            >
                                <button
                                    type="button"
                                    className="rc__btn"
                                    data-active={isActive || undefined}
                                    // The accessible name starts with the visible initials
                                    // (Lighthouse: label-content-name-mismatch).
                                    aria-label={`${items[i].initials}, review by ${items[i].name}`}
                                    aria-current={isActive ? "true" : undefined}
                                    tabIndex={st.hidden ? -1 : 0}
                                    style={{ transform: `rotate(${-st.deg}deg)` }}
                                    onClick={() => select(i)}
                                >
                                    {items[i].initials}
                                </button>
                            </div>
                        );
                    })}
                </div>
            </div>
        </MotionConfig>
    );
}
