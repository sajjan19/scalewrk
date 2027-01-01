"use client";

import { useEffect, useRef, useState } from "react";

/*
  The clip behind the Home hero: from Earth down to San Francisco, across five more tech cities to New York and back
  out to Earth (public/hero/tech-cities.mp4, made in marketing/hero-video).
  It loops, about 16 seconds a round: the file's last second fades into its first frames, so there is no jump.
  The city names in the corner follow the clip's own clock.
  It pauses while it is scrolled out of view. Phones get a smaller file.
  People who turn off motion or save data get a still image of Earth.
*/
// When each city is in view, in seconds
const cities = [
  { name: "San Francisco Bay Area", from: 1.1, to: 2.5 },
  { name: "Seattle", from: 2.8, to: 4 },
  { name: "Los Angeles", from: 4.3, to: 5.5 },
  { name: "Austin", from: 5.8, to: 7 },
  { name: "Chicago", from: 7.3, to: 8.5 },
  { name: "Boston", from: 8.8, to: 10 },
  { name: "New York", from: 11.2, to: 13 },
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
    fetch(small ? "/hero/tech-cities-small.mp4" : "/hero/tech-cities.mp4", { signal: stop.signal })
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
        poster="/hero/cities-start.webp"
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
