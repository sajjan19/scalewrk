"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

/* Text that rolls when it changes: the old words slide up and out, the new ones rise in from below.
   Used for the section name in the nav bar ("/ how it works" → "/ why scalewrk"). */
export function RollText({ text, className = "" }: { text: string; className?: string }) {
  const [shown, setShown] = useState(text);
  const el = useRef<HTMLSpanElement>(null);
  const first = useRef(true);

  // Text changed: slide the old words out, then swap
  useEffect(() => {
    if (text === shown || !el.current) return;
    // Motion off: swap straight away (a zero-length tween, so the swap still happens in its callback)
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tween = gsap.to(el.current, {
      yPercent: still ? 0 : -100,
      opacity: still ? 1 : 0,
      duration: still ? 0 : 0.15,
      ease: "power2.in",
      onComplete: () => setShown(text),
    });
    return () => {
      tween.kill();
    };
  }, [text, shown]);

  // New words in place: rise them in (not on the first render)
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!el.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(el.current, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.25, ease: "power2.out" });
  }, [shown]);

  return (
    <span className="inline-block overflow-hidden align-bottom">
      <span ref={el} className={`inline-block ${className}`}>
        {shown}
      </span>
    </span>
  );
}
