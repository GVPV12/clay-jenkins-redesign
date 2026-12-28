"use client";

import { useEffect, useState } from "react";
import { firm } from "@/content/site";

// Phones only: a slim bar with Call and Free consultation. It appears once the
// hero has scrolled away and hides when the contact form is on screen.
export function CallBar() {
  const [pastHero, setPastHero] = useState(false);
  const [atForm, setAtForm] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("[data-hero]");
    const form = document.querySelector("#contact");
    if (!hero || !form) return;
    const a = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting), { threshold: 0 });
    // Any part of the contact section on screen hides the bar: the section is
    // taller than a phone screen, so a ratio threshold could fail inside it.
    const b = new IntersectionObserver(([e]) => setAtForm(e.isIntersecting), { threshold: 0 });
    a.observe(hero);
    b.observe(form);
    return () => {
      a.disconnect();
      b.disconnect();
    };
  }, []);

  const show = pastHero && !atForm;
  return (
    <div className="callbar" data-show={show || undefined} inert={!show} aria-label="Call or ask for a consultation">
      <a className="btn btn-gold" href={firm.phoneHref}>
        Call
      </a>
      <a className="btn btn-line" href="#contact">
        Free consultation
      </a>
    </div>
  );
}
