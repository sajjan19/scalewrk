/*
  Small building blocks used on every page: buttons, section wrappers, headings.
*/
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { HeroMotion } from "./Motion";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light" | "brand";
  className?: string;
};

const buttonStyles = {
  primary: "bg-ink text-night hover:bg-ink/85",
  secondary: "border-2 border-ink/80 bg-transparent text-ink hover:bg-ink hover:text-night", // see-through with a light outline; fills light with dark text on hover
  light: "btn-brand",
  brand: "btn-brand", // logo gradient, used for every "Book a call" button
};

export function Button({ href, children, variant = "primary", className = "" }: ButtonProps) {
  const external = href.startsWith("http") || href.startsWith("mailto:");
  const classes = `btn lift inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-[15px] font-medium ${buttonStyles[variant]} ${className}`;
  if (external) {
    return (
      <a href={href} className={classes} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

// Calendar icon used on every "Book a call" button
export function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <rect x="3" y="4.5" width="18" height="16" rx="2.5" />
      <path d="M3 9.5h18M8 2.5v4M16 2.5v4" strokeLinecap="round" />
    </svg>
  );
}

// Arrows after link and button text are switched off (they read as template). Kept so callers still work.
export function Arrow() {
  return null;
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Section({
  children,
  className = "",
  tone = "white",
  id,
}: {
  children: ReactNode;
  className?: string;
  tone?: "white" | "mist";
  id?: string;
  stars?: number; // no longer drawn: the Cascadia theme has no stars (kept so pages that pass it still work)
}) {
  return (
    <section
      id={id}
      className={`py-12 sm:py-24 ${tone === "mist" ? "bg-mist" : "tone-white"} ${className}`}
    >
      {/* reveal-group: content fades and slides in as it scrolls into view (see globals.css) */}
      <Container className="reveal-group">{children}</Container>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow-code mb-3">{children}</p>;
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`max-w-4xl ${className}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      {/* Capped at 11% of the screen width so one long word fits a small phone even with very large text */}
      <h2 className="text-[min(1.875rem,11vw)] leading-tight font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 max-w-3xl text-lg leading-relaxed text-body text-pretty">{intro}</p>}
    </div>
  );
}

// Page top: a "// label", then one title. No extra line under the title.
// Navy like the Home hero, so every page opens the same way (theme-dark flips the colours inside)
export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <section className="theme-dark relative overflow-hidden border-b border-line bg-night pt-12 pb-14 sm:pt-20 sm:pb-20">
      <div aria-hidden="true" className="line-grid absolute inset-0" />
      <div aria-hidden="true" className="brand-glow absolute inset-0" />
      <Container className="relative">
        {/* Each piece comes in on page load, one after another (HeroMotion, same as the Home hero) */}
        <div data-hero="1">
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
        {/* Small phones: the size eases down (to 28px at 320px wide) so short titles stay on two lines */}
        <h1 data-hero="2" className="relative text-[clamp(1.75rem,8.6vw,2.25rem)] leading-tight font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">{title}</h1>
        {children && <div data-hero="3" className="mt-8 flex flex-col gap-3 sm:flex-row">{children}</div>}
      </Container>
      <HeroMotion />
    </section>
  );
}

/*
  Renders text, turning anything in [square brackets] into a highlighted
  placeholder so it can't be missed before launch.
*/
export function Text({ children }: { children: string }) {
  const parts = children.split(/(\[[^\]]+\])/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("[") && part.endsWith("]") ? (
          <span key={i} className="placeholder">
            {part.slice(1, -1)}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

export function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 flex-none text-brand" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <path d="M5 10.5l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CheckList({ items, className = "" }: { items: ReactNode[]; className?: string }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 leading-relaxed text-body">
          <CheckIcon />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
