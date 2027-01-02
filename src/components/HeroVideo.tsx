"use client";

import { useEffect, useRef } from "react";

/*
  The clip behind the Home hero (public/hero/growth.mp4): a startup growing up. From Earth down through the clouds to San Francisco
  and a small team, along the skyline to New York and a bigger team, then to Seattle and a large team, then to Los Angeles and a team whose rocket lifts off, back up to Earth.
  It is made from nine short clips and one cloud picture in marketing/hero-flyover. They are AI-generated, so the teams are not real clients.
  It loops, about 37 seconds a round: it ends on the same picture of Earth it starts with, so there is no jump.
  It pauses while it is scrolled out of view. Phones held upright get their own tall cut that follows the action.
  Behind it sits a still of its first frame, which shows while it loads and for people who turn off motion or save data.
*/
export function HeroVideo({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const showStill = () => {
      video.removeAttribute("src");
      video.load();
    };
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      showStill();
      return;
    }
    // Load the whole file first, then play it. Our host doesn't send files in ranges, which iPhones need
    // when a video has a normal src.
    const stop = new AbortController();
    let url = "";
    const inView = new IntersectionObserver(([entry]) => {
      if (!url) return;
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    const small = window.matchMedia("(max-width: 639px) and (orientation: portrait)").matches;
    fetch(small ? "/hero/growth-small.mp4" : "/hero/growth.mp4", { signal: stop.signal })
      .then((r) => (r.ok ? r.blob() : Promise.reject(r.status)))
      .then((blob) => {
        url = URL.createObjectURL(blob);
        video.muted = true;
        video.src = url;
        return video.play();
      })
      .then(() => {
        if (!stop.signal.aborted) inView.observe(video);
      })
      // No clip, or a phone in low-power mode: show the still instead
      .catch(() => {
        if (!stop.signal.aborted) showStill();
      });
    return () => {
      stop.abort();
      inView.disconnect();
      if (url) URL.revokeObjectURL(url);
    };
  }, []);

  return (
    <div aria-hidden="true">
      <picture>
        <source media="(max-width: 639px) and (orientation: portrait)" srcSet="/hero/flyover-start-small.webp" />
        <img src="/hero/flyover-start.webp" alt="" fetchPriority="high" className={className} />
      </picture>
      <video ref={ref} className={className} muted loop playsInline disablePictureInPicture tabIndex={-1} />
    </div>
  );
}
