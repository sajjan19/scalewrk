"use client";

import { useEffect, useRef, useState } from "react";

/*
  The clip behind the Home hero (public/hero/growth.mp4): a startup growing up. From Earth down through the clouds to San Francisco
  and a small team, through their computer screen to New York and a bigger team, then to Seattle and a large office, and back up to Earth.
  It is made from three short clips and five still pictures in marketing/hero-flyover. They are AI-generated, so the teams are not real clients.
  It loops, about 25 seconds a round: it ends on the same picture of Earth it starts with, so there is no jump.
  The words in the corner follow the clip's own clock.
  It pauses while it is scrolled out of view. Phones get a smaller file.
  People who turn off motion or save data get a still image of Earth.
*/
// When each scene is in view, in seconds
const scenes = [
  { name: "San Francisco Bay Area", from: 4.4, to: 6.7 },
  { name: "Small team", from: 7.9, to: 10.4 },
  { name: "New York", from: 11.4, to: 13.1 },
  { name: "Growing team", from: 14.2, to: 16.3 },
  { name: "Seattle", from: 17.5, to: 19.2 },
  { name: "Large team", from: 20.3, to: 22.2 },
];

export function HeroVideo({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [scene, setScene] = useState("");

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const showStill = () => {
      setScene("");
      video.removeAttribute("src");
      video.load();
      video.poster = "/hero/flyover-start.webp";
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
    const small = window.matchMedia("(max-width: 639px)").matches;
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
    <>
      <video
        ref={ref}
        className={className}
        poster="/hero/flyover-start.webp"
        muted
        loop
        playsInline
        disablePictureInPicture
        tabIndex={-1}
        aria-hidden="true"
        onTimeUpdate={(e) => {
          const now = e.currentTarget.currentTime;
          setScene(scenes.find((c) => now >= c.from && now < c.to)?.name ?? "");
        }}
      />
      {/* All the names sit on the same spot; only the one in view shows */}
      <div aria-hidden="true" className="absolute right-4 bottom-4 z-10 grid text-right sm:right-6 sm:bottom-6 lg:right-10 lg:bottom-8">
        {scenes.map((c) => (
          <span
            key={c.name}
            className={`col-start-1 row-start-1 text-lg font-medium text-white transition-opacity duration-300 [text-shadow:0_1px_3px_rgb(6_11_32/0.95),0_0_14px_rgb(6_11_32/0.95),0_0_28px_rgb(6_11_32/0.8)] sm:text-xl ${
              scene === c.name ? "opacity-100" : "opacity-0"
            }`}
          >
            {c.name}
          </span>
        ))}
      </div>
    </>
  );
}
