"use client";

import { useEffect, useRef } from "react";

/*
  The clip behind the Home hero: scattered lights join up into a network (public/hero/).
  It plays once, about 4 seconds, then rests on the finished network, so nothing keeps moving behind the text.
  People who turn off motion or save data get the finished network as a still image.
*/
export function HeroVideo({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const showStill = () => {
      video.removeAttribute("src");
      video.load();
      video.poster = "/hero/network-end.webp";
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
    fetch("/hero/network.mp4", { signal: stop.signal })
      .then((r) => (r.ok ? r.blob() : Promise.reject(r.status)))
      .then((blob) => {
        url = URL.createObjectURL(blob);
        video.muted = true;
        video.src = url;
        return video.play();
      })
      // No clip, or a phone in low-power mode: show the still instead
      .catch(() => {
        if (!stop.signal.aborted) showStill();
      });
    return () => {
      stop.abort();
      if (url) URL.revokeObjectURL(url);
    };
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      poster="/hero/network-start.webp"
      muted
      playsInline
      disablePictureInPicture
      tabIndex={-1}
      aria-hidden="true"
    />
  );
}
