"use client";

import { useCallback, useRef, useState } from "react";
import { Header } from "./Header";

// Owns the menu state. The StaggeredMenu panel is wired in at checkpoint C.
export function SiteChrome() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const toggle = useCallback(() => setOpen((o) => !o), []);

  return <Header menuOpen={open} onMenuToggle={toggle} menuButtonRef={buttonRef} />;
}
