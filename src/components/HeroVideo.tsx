"use client";

import { useEffect, useRef, useState } from "react";

/*
  The clip behind the Home hero: from Earth down through the clouds, over seven tech cities, then back up through the clouds to Earth
  (public/hero/flyover.mp4). It is made from still photos in marketing/hero-flyover.
  It loops, about 20 seconds a round: it ends on the same picture of Earth it starts with, so there is no jump.
  The city names in the corner follow the clip's own clock.
  It pauses while it is scrolled out of view. Phones get a smaller file.
  People who turn off motion or save data get a still image of Earth.
*/
// When each city is in view, in seconds
const cities = [
  { name: "San Francisco Bay Area", from: 2.80, to: 4.40 },
  { name: "Seattle", from: 4.95, to: 6.50 },
  { name: "Los Angeles", from: 7.05, to: 8.60 },
  { name: "Austin", from: 9.15, to: 10.70 },
  { name: "Chicago", from: 11.25, to: 12.80 },
  { name: "Boston", from: 13.35, to: 14.90 },
  { name: "New York", from: 15.45, to: 17.30 },
];

export function HeroVideo({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [city, setCity] = useState("");

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const showStill = () => {
      setCity("");
      video.removeAttribute("src");
      video.load();
      video.poster = "/hero/cities-end.webp";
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
    fetch(small ? "/hero/flyover-small.mp4" : "/hero/flyover.mp4", { signal: stop.signal })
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
          setCity(cities.find((c) => now >= c.from && now < c.to)?.name ?? "");
        }}
      />
      {/* All the names sit on the same spot; only the one in view shows */}
      <div aria-hidden="true" className="absolute right-4 bottom-4 z-10 grid text-right sm:right-6 sm:bottom-6 lg:right-10 lg:bottom-8">
        {cities.map((c) => (
          <span
            key={c.name}
            className={`col-start-1 row-start-1 text-lg font-medium text-white transition-opacity duration-300 [text-shadow:0_1px_12px_rgb(6_11_32/0.9)] sm:text-xl ${
              city === c.name ? "opacity-100" : "opacity-0"
            }`}
          >
            {c.name}
          </span>
        ))}
      </div>
    </>
  );
}
