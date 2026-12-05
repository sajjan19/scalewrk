import { useId } from "react";

// The Scalewrk "S" ribbon mark, redrawn as SVG from the brand logo.
// Points are shared with the favicon and social images (src/lib/brand.ts).
import { markPoints, markViewBox } from "@/lib/brand";

// `light`: a brighter version of the brand gradient (same as the headline's "Scale" and "Talent") for dark backgrounds
export function LogoMark({ className = "h-7 w-auto", light = false }: { className?: string; light?: boolean }) {
  const id = useId();
  return (
    <svg viewBox={markViewBox} className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={light ? "#b48cff" : "#7a2ff5"} />
          <stop offset="1" stopColor={light ? "#6aa8ff" : "#0d6efd"} />
        </linearGradient>
      </defs>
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
