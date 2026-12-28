"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { StaggeredMenu } from "@/components/StaggeredMenu";
import { firm, nav } from "@/content/site";
import { Header } from "./Header";

const items = nav.map((n) => ({ label: n.label, ariaLabel: n.label, link: n.href }));

// Owns the menu: our two-line button in the header drives StaggeredMenu's panel.
// Escape closes, focus is trapped while open and returns to the button, page
// scroll locks, and a link click closes the panel before scrolling to its section.
export function SiteChrome() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  const close = useCallback(() => setOpen(false), []);
  const toggle = useCallback(() => setOpen((o) => !o), []);

  const panel = () => document.getElementById("staggered-menu-panel");

  // Scroll lock + focus in / focus back.
  useEffect(() => {
    const root = document.documentElement;
    if (open) {
      wasOpen.current = true;
      root.style.overflow = "hidden";
      window.__lenis?.stop();
      const t = window.setTimeout(() => {
        panel()?.querySelector<HTMLElement>("a, button")?.focus({ preventScroll: true });
      }, 350);
      return () => window.clearTimeout(t);
    }
    root.style.overflow = "";
    window.__lenis?.start();
    if (wasOpen.current) buttonRef.current?.focus({ preventScroll: true });
  }, [open]);

  // Escape, focus trap (button + panel links), click away.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab") return;
      const p = panel();
      const btn = buttonRef.current;
      if (!p || !btn) return;
      const focusables = [btn, ...Array.from(p.querySelectorAll<HTMLElement>("a[href], button"))];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;
      const inside = active && focusables.includes(active);
      if (e.shiftKey && (active === first || !inside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !inside)) {
        e.preventDefault();
        first.focus();
      }
    };
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node;
      if (panel()?.contains(t) || buttonRef.current?.contains(t)) return;
      close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [open, close]);

  // In-page links: close first (unlocks scroll), then go to the section.
  useEffect(() => {
    const p = panel();
    if (!p) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      e.preventDefault();
      const target = document.querySelector<HTMLElement>(a.getAttribute("href")!);
      wasOpen.current = false; // focus goes to the section, not back to the button
      setOpen(false);
      window.setTimeout(() => {
        if (!target) return;
        // No extra offset: Lenis already honours the section's scroll-margin-top.
        if (window.__lenis) window.__lenis.scrollTo(target);
        else target.scrollIntoView({ behavior: "auto", block: "start" });
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }, 60);
    };
    p.addEventListener("click", onClick);
    return () => p.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      <Header menuOpen={open} onMenuToggle={toggle} menuButtonRef={buttonRef} />
      <StaggeredMenu
        isFixed
        hideHeader
        open={open}
        position="right"
        items={items}
        colors={["#6B4A05", "#ECAC0A"]}
        accentColor="#ECAC0A"
        displaySocials={false}
        displayItemNumbering={false}
        panelLabel="Site menu"
        footer={
          <>
            <a className="btn btn-gold" href={firm.phoneHref}>
              Call {firm.phoneDisplay}
            </a>
            <p className="menu-footnote">{firm.callLine}.</p>
          </>
        }
      />
    </>
  );
}
