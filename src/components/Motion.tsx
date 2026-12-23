"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/*
  The site's two GSAP moments. Both play once, use one ease-out curve and are skipped for people
  who turn off motion. The starting state (hidden) is set in globals.css under "GSAP motion",
  only when scripts run, so the page never stays blank without JavaScript.
*/

const ease = "power2.out";
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Home hero: every element marked data-hero="1", "2"... comes in by its number (a short fade and rise). */
export function HeroMotion() {
  useEffect(() => {
    const items = [...document.querySelectorAll<HTMLElement>("[data-hero]")]
      .filter((el) => el.offsetParent) // skip the hidden copy (phone vs desktop terminal)
      .sort((a, b) => Number(a.dataset.hero) - Number(b.dataset.hero));
    if (reduced()) {
      gsap.set(items, { opacity: 1, y: 0 });
      return;
    }
    const tween = gsap.fromTo(items, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.09, ease });
    return () => {
      tween.kill();
    };
  }, []);
  return null;
}

/* Process steps: once the row scrolls into view, the cards come in one by one and each connecting line draws
   across to the next card. `targetId` is the id of the list (see ProcessCards). */
export function StepsMotion({ targetId }: { targetId: string }) {
  useEffect(() => {
    const list = document.getElementById(targetId);
    if (!list) return;
    const cards = list.querySelectorAll("[data-step]");
    const lines = list.querySelectorAll("[data-step-line]");
    if (reduced()) {
      gsap.set(cards, { opacity: 1, y: 0 });
      gsap.set(lines, { scaleX: 1 });
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    const tl = gsap.timeline({ scrollTrigger: { trigger: list, start: "top 80%", once: true } });
    cards.forEach((card, i) => {
      tl.fromTo(card, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease }, i * 0.18);
      const line = card.querySelector("[data-step-line]");
      if (line) tl.fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease }, i * 0.18 + 0.3);
    });
    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
      gsap.set(cards, { opacity: 1, y: 0 });
      gsap.set(lines, { scaleX: 1 });
    };
  }, [targetId]);
  return null;
}
