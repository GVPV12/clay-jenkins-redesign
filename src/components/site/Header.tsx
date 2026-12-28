"use client";

import { useEffect, useState } from "react";
import { firm } from "@/content/site";

type Props = {
  menuOpen: boolean;
  onMenuToggle: () => void;
  menuButtonRef?: React.Ref<HTMLButtonElement>;
};

export function Header({ menuOpen, onMenuToggle, menuButtonRef }: Props) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="site-header" data-scrolled={scrolled || menuOpen ? "true" : "false"}>
      <a href="#top" className="site-header__logo" aria-label={`${firm.name}, back to top`}>
        {/* Original 290x59 file from clayjenkins.com, never taller than 40px. */}
        <img src="/firm/logo.webp" alt={firm.name} width={290} height={59} />
      </a>
      <div className="site-header__right">
        <a className="site-header__phone" href={firm.phoneHref}>
          {firm.phoneDisplay}
        </a>
        <button
          ref={menuButtonRef}
          type="button"
          className="menu-btn"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="staggered-menu-panel"
          onClick={onMenuToggle}
        >
          <span className="menu-btn__box" aria-hidden="true">
            <span className="menu-btn__line" />
            <span className="menu-btn__line" />
          </span>
        </button>
      </div>
    </header>
  );
}
