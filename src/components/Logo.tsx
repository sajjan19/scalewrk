import { useId } from "react";

// The Scalewrk "S" ribbon mark, redrawn as SVG from the brand logo.
// Points are shared with the favicon and social images (src/lib/brand.ts).
import { markPoints, markViewBox } from "@/lib/brand";

// `glow`: a round glow behind the S like a bright star: white in the middle, cool blue-white at the edge
// (the colour stars really are in the night sky). Used on the dark hero.
export function LogoMark({ className = "h-7 w-auto", glow = false }: { className?: string; glow?: boolean }) {
  const id = useId();
  return (
    <svg viewBox={markViewBox} className={`overflow-visible ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
          {/* Mostly Persian blue, turning Persian green only on the last part */}
          <stop offset="0" stopColor="#1c39bb" />
          <stop offset="0.6" stopColor="#1c39bb" />
          <stop offset="1" stopColor="#00a693" />
        </linearGradient>
        {glow && (
          <>
            {/* The colour of a real star: white in the middle with a cool blue-white edge (like Sirius or Vega) */}
            <radialGradient id={`${id}-glow`}>
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.45" stopColor="#e8eeff" />
              <stop offset="1" stopColor="#b8c9ff" stopOpacity="0.15" />
            </radialGradient>
            {/* In logo units (the S is 274 tall): a soft round glow like the sun */}
            <filter id={`${id}-blur`} x="-200%" y="-200%" width="500%" height="500%">
              <feGaussianBlur stdDeviation="70" />
            </filter>
          </>
        )}
      </defs>
      {/* Round glow behind the S (centre of the 192 × 274 mark) */}
      {glow && <circle cx="96" cy="137" r="230" fill={`url(#${id}-glow)`} filter={`url(#${id}-blur)`} opacity={0.8} />}
      <polygon points={markPoints} fill={`url(#${id})`} />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark className="h-7 w-auto" />
      <span className={`text-[1.35rem] leading-none tracking-tight ${light ? "text-white" : "text-ink"}`}>
        <span className="font-bold">scalewrk</span>
        <span className="font-light">.ai</span>
      </span>
    </span>
  );
}
