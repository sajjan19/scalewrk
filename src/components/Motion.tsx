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
    // Every piece, including the hidden copy (phone vs desktop terminal), so whichever copy shows after a
    // resize or rotation is visible too. Each piece starts at its own number, so both copies come in together.
    const items = [...document.querySelectorAll<HTMLElement>("[data-hero]")];
    if (reduced()) {
      gsap.set(items, { opacity: 1, y: 0 });
      return;
    }
    const tl = gsap.timeline();
    items.forEach((el) => {
      tl.fromTo(el, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease }, (Number(el.dataset.hero) - 1) * 0.09);
    });
    return () => {
      tl.kill();
      gsap.set(items, { opacity: 1, y: 0 });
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

/* Generic "one after another once in view": every element matching data-seq inside `targetId` fades and
   rises in turn (used for the Scalewrk column of the comparison table). */
export function SequenceMotion({ targetId }: { targetId: string }) {
  useEffect(() => {
    const box = document.getElementById(targetId);
    if (!box) return;
    const items = box.querySelectorAll("[data-seq]");
    if (reduced()) {
      gsap.set(items, { opacity: 1, x: 0 });
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    const tween = gsap.fromTo(
      items,
      { opacity: 0, x: -8 },
      { opacity: 1, x: 0, duration: 0.45, stagger: 0.18, ease, scrollTrigger: { trigger: box, start: "top 75%", once: true } },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      gsap.set(items, { opacity: 1, x: 0 });
    };
  }, [targetId]);
  return null;
}

/* Icons inside `targetId` marked data-draw draw their own lines once in view (the "Filled" ticks). */
export function DrawMotion({ targetId }: { targetId: string }) {
  useEffect(() => {
    const box = document.getElementById(targetId);
    if (!box || reduced()) return;
    const paths = [...box.querySelectorAll<SVGGeometryElement>("[data-draw] path, [data-draw] circle")];
    paths.forEach((p) => {
      const len = p.getTotalLength();
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
    });
    gsap.registerPlugin(ScrollTrigger);
    const tween = gsap.to(paths, {
      strokeDashoffset: 0,
      duration: 0.6,
      stagger: 0.12,
      ease,
      scrollTrigger: { trigger: box, start: "top 80%", once: true },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      gsap.set(paths, { clearProps: "strokeDasharray,strokeDashoffset" });
    };
  }, [targetId]);
  return null;
}

/* Phones: as the next card slides over a stuck one (card-stack in globals.css), the card underneath shrinks a
   little, so the cards read as a deck. The sticking itself is plain CSS, so scrolling stays normal. */
export function StackMotion({ targetId }: { targetId: string }) {
  useEffect(() => {
    const list = document.getElementById(targetId);
    if (!list) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    // Same conditions as card-stack in globals.css
    mm.add("(max-width: 639px) and (min-height: 35rem) and (prefers-reduced-motion: no-preference)", () => {
      const items = [...list.children] as HTMLElement[];
      // Where the page is scrolled to when card i reaches its stuck place
      const stuckAt = (i: number) => {
        let y = list.getBoundingClientRect().top + window.scrollY;
        for (let k = 0; k < i; k++) y += items[k].offsetHeight + parseFloat(getComputedStyle(items[k]).marginBottom);
        return y - parseFloat(getComputedStyle(items[i]).top);
      };
      items.slice(0, -1).forEach((item, i) => {
        gsap.fromTo(
          item.querySelector("[data-stack-card]"),
          { scale: 1 },
          {
            scale: 1 - 0.035 * (items.length - 1 - i),
            transformOrigin: "50% 0%",
            ease: "none",
            scrollTrigger: {
              start: () => stuckAt(i + 1) - item.offsetHeight,
              end: () => stuckAt(items.length - 1),
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      });
    });
    return () => mm.revert();
  }, [targetId]);
  return null;
}

/* The scrolling company strip: GSAP runs the loop instead of CSS, so hovering can slow it right down
   (and speed it back up) instead of stopping dead. */
export function MarqueeMotion({ targetId }: { targetId: string }) {
  useEffect(() => {
    const box = document.getElementById(targetId);
    const track = box?.querySelector<HTMLElement>(".marquee-track");
    if (!box || !track || reduced()) return;
    track.style.animation = "none"; // GSAP takes over from the CSS loop
    const loop = gsap.fromTo(track, { xPercent: 0 }, { xPercent: -50, duration: 90, ease: "none", repeat: -1 });
    const slow = () => gsap.to(loop, { timeScale: 0.15, duration: 0.6, ease });
    const fast = () => gsap.to(loop, { timeScale: 1, duration: 0.6, ease });
    box.addEventListener("mouseenter", slow);
    box.addEventListener("mouseleave", fast);
    return () => {
      box.removeEventListener("mouseenter", slow);
      box.removeEventListener("mouseleave", fast);
      loop.kill();
      track.style.animation = "";
      gsap.set(track, { clearProps: "transform" });
    };
  }, [targetId]);
  return null;
}
