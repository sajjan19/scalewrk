"use client";

import { useRef } from "react";
import { gsap } from "gsap";

/* FAQ list on For Startups. Each question is a <details> (works without JavaScript); GSAP slides the answer
   open and closed instead of letting it jump. */
export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="mt-10 divide-y divide-line rounded-2xl bg-surface ring-1 ring-line">
      {faqs.map((f) => (
        <FaqItem key={f.q} q={f.q} a={f.a} />
      ))}
    </div>
  );
}

// The whole row is the tap target (padding sits on the summary, not the row)
function FaqItem({ q, a }: { q: string; a: string }) {
  const details = useRef<HTMLDetailsElement>(null);
  const answer = useRef<HTMLDivElement>(null);

  function toggle(e: React.MouseEvent) {
    const d = details.current;
    const box = answer.current;
    if (!d || !box || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; // let the browser open it
    e.preventDefault();
    gsap.killTweensOf(box);
    if (!d.open) {
      d.open = true;
      gsap.fromTo(box, { height: 0, opacity: 0 }, { height: "auto", opacity: 1, duration: 0.3, ease: "power2.out", clearProps: "height" });
    } else {
      gsap.to(box, {
        height: 0,
        opacity: 0,
        duration: 0.25,
        ease: "power2.out",
        onComplete: () => {
          d.open = false;
          gsap.set(box, { clearProps: "height,opacity" });
        },
      });
    }
  }

  return (
    <details ref={details} className="group">
      <summary onClick={toggle} className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 text-lg font-medium">
        {q}
        <span className="text-2xl leading-none text-muted transition-transform group-open:rotate-45" aria-hidden="true">
          +
        </span>
      </summary>
      {/* Shifted up 12px so the answer sits close to its question while the row keeps its padding */}
      <div ref={answer} className="-translate-y-3 overflow-hidden">
        <p className="px-6 pb-3 leading-relaxed text-body">{a}</p>
      </div>
    </details>
  );
}
