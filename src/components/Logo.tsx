import { useId } from "react";

// The Scalewrk "S" ribbon mark, redrawn as SVG from the brand logo.
// Points are shared with the favicon and social images (src/lib/brand.ts).
import { markPoints, markViewBox } from "@/lib/brand";

// `glow`: a blurred copy of the S behind it with the colours crossed over (sky blue on the left where the S
// is purple, light violet on the right where it is blue), in the hero star colours. Used on the dark hero.
export function LogoMark({ className = "h-7 w-auto", glow = false }: { className?: string; glow?: boolean }) {
  const id = useId();
  return (
    <svg viewBox={markViewBox} className={`overflow-visible ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7a2ff5" />
          <stop offset="1" stopColor="#0d6efd" />
        </linearGradient>
        {glow && (
          <>
            <linearGradient id={`${id}-glow`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#3fa0ff" />
              <stop offset="1" stopColor="#9685ff" />
            </linearGradient>
            {/* Sizes are in logo units (the S is 274 tall). The glow is spread out past the edges first, then
                blurred, so the crossed colours show around the S instead of hiding behind it */}
            <filter id={`${id}-blur`} x="-100%" y="-100%" width="300%" height="300%">
              <feMorphology operator="dilate" radius="18" />
              <feGaussianBlur stdDeviation="24" />
            </filter>
            <filter id={`${id}-wide`} x="-150%" y="-150%" width="400%" height="400%">
              <feGaussianBlur stdDeviation="80" />
            </filter>
          </>
        )}
      </defs>
      {glow && (
        <>
          <polygon points={markPoints} fill={`url(#${id}-glow)`} filter={`url(#${id}-wide)`} opacity={0.55} />
          <polygon points={markPoints} fill={`url(#${id}-glow)`} filter={`url(#${id}-blur)`} />
        </>
      )}
      <polygon points={markPoints} fill={`url(#${id})`} />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark className="h-7 w-auto" />
      <span className={`text-[1.35rem] leading-none tracking-tight ${light ? "text-white" : "text-ink"}`}>
        <span className="font-bold">scalewrk</span>{" "}
        <span className="font-light">talent</span>
      </span>
    </span>
  );
}
