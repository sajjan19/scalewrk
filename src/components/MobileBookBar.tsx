"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { bookingHref } from "@/content/site";
import { Arrow, CalendarIcon } from "./ui";

// Sticky bar on phones, so the main action is always one tap away.
// It slides up once the page's own main button (the first one in <main> going to the same place) has scrolled
// off the top, so the same button never shows twice. Pages without one show it after a short scroll.
// Engineer pages show engineer actions: job pages "Apply for this role", the Jobs and Engineers pages
// "Share your profile". Hidden on pages that already show the calendar or a form.
const hiddenOn = ["/book-a-call", "/meet", "/testimonial", "/share-profile"];

// How far (in pixels) you scroll before the bar appears
const SHOW_AFTER = 40;

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}

// True once the page's own button for `href` is above the screen. Only a button near the top counts (within
// about the first screen and a half); otherwise the bar shows after a short scroll.
function pastPageButton(href: string) {
  const own = [...document.querySelectorAll<HTMLAnchorElement>(`main a[href="${href}"]`)].find((a) => a.offsetParent);
  const rect = own?.getBoundingClientRect();
  if (!rect || rect.top + window.scrollY > window.innerHeight * 1.5) return window.scrollY > SHOW_AFTER;
  return rect.bottom < 0;
}

export function MobileBookBar() {
  const pathname = usePathname();
  // Engineer pages get an engineer action; everyone else sees "Book a call"
  const jobSlug = pathname.startsWith("/jobs/") ? pathname.split("/")[2] : null;
  const action = jobSlug
    ? { href: `/share-profile?job=${jobSlug}`, label: "Apply for this role" }
    : pathname === "/jobs" || pathname === "/engineers"
      ? { href: "/share-profile", label: "Share your profile" }
      : null;
  const href = action?.href ?? bookingHref;
  const scrolled = useSyncExternalStore(subscribe, () => pastPageButton(href), () => false);
  if (hiddenOn.includes(pathname)) return null;

  return (
    <div
      aria-hidden={!scrolled}
      className={`mobile-book-bar ${action ? "theme-engineer" : ""} fixed inset-x-0 bottom-0 z-40 border-t border-line bg-night/90 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur transition-transform duration-300 ease-out motion-reduce:transition-none lg:hidden ${
        scrolled ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
    >
      <Link
        href={href}
        tabIndex={scrolled ? undefined : -1}
        className="btn btn-brand lift flex min-h-12 items-center justify-center gap-2 rounded-xl text-[15px] font-medium"
      >
        {action ? (
          <>
            {action.label} <Arrow />
          </>
        ) : (
          <>
            <CalendarIcon /> Book a call
          </>
        )}
      </Link>
    </div>
  );
}
