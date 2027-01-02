"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { RollText } from "./RollText";
import { ChevronDown } from "lucide-react";
import { bookingHref, nav, type NavItem } from "@/content/site";
import { Logo } from "./Logo";
import { CalendarIcon } from "./ui";

// True when the page you're on is this menu item (or one of its sub-pages)
function isActive(item: NavItem, pathname: string) {
  const hrefs = [item.href, ...(item.children ?? []).map((c) => c.href)];
  return hrefs.some((href) => pathname === href || (href !== "/" && pathname.startsWith(`${href}/`)));
}

// The page name shown after the logo, lowercase like a file path
const crumbs: Record<string, string> = {
  startups: "for startups",
  engineers: "for candidates",
  roles: "roles",
  jobs: "jobs",
  about: "about",
  contact: "contact",
  "book-a-call": "book a call",
  "share-profile": "share profile",
  testimonial: "testimonial",
  meet: "meet",
  privacy: "privacy",
};

function crumbFor(pathname: string) {
  const first = pathname.split("/").filter(Boolean)[0];
  if (!first) return null; // Home shows the section being read instead (see useBehind)
  if (first.startsWith("tech-recruiter-")) return first.replace("tech-recruiter-", "").replace(/-/g, " ");
  return crumbs[first] ?? first.replace(/-/g, " ");
}

// What is right under the nav bar: whether it's dark (the Home hero, a city photo, the footer)
// and the name of the section being read (its "// label"), so the bar can show "/ what we do".
// The page's own top section (the one with the h1) doesn't count: there the page name is enough.
function useBehind(pathname: string) {
  const [dark, setDark] = useState(true);
  const [section, setSection] = useState<string | null>(null);
  const [atTop, setAtTop] = useState(true);
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      setAtTop(window.scrollY < 24);
      // Dark only when both sides of the middle are dark, so a navy card on one half doesn't count
      setDark([0.35, 0.65].every((x) => document.elementFromPoint(window.innerWidth * x, 72)?.closest(".theme-dark, footer")));
      // The section being read is the one filling most of the screen: look 40% of the way down, not just under the bar
      const sec = document.elementFromPoint(window.innerWidth / 2, window.innerHeight * 0.4)?.closest("section");
      const label = sec && !sec.querySelector("h1") ? sec.querySelector(".eyebrow-code")?.textContent : null;
      setSection(label ? label.trim().toLowerCase() : null);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);
  return { dark, section, atTop };
}

export function Header() {
  const pathname = usePathname();
  // See-through nav bar: dark glass over dark sections, white glass over white ones
  const { dark: onDark, section, atTop } = useBehind(pathname);
  // Phones, top of Home: no bar at all, so the hero clip reaches the top edge. The glass comes back on scroll
  const clear = pathname === "/" && atTop ? "max-sm:border-transparent max-sm:bg-transparent max-sm:backdrop-blur-none" : "";
  // Where the visitor is: the page name, then the section they've scrolled to ("/ about / our team").
  // Home has no page name, so it shows just the section (nothing at the top)
  const page = crumbFor(pathname);
  // The mobile menu remembers which page it was opened on, so it closes itself after navigating
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  // True for a moment while the menu plays its closing animation (then it's removed)
  const [closing, setClosing] = useState(false);
  const iconOpen = open && !closing;

  // Close with an animation (the X button and Escape). Tapping a link closes right away since the page changes.
  const closeMenu = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setOpenOn(null);
    setClosing(true);
    window.setTimeout(() => {
      setOpenOn(null);
      setClosing(false);
    }, 300); // matches the closing animation in globals.css
  }, []);

  // While the phone menu is open, stop the page behind it from scrolling (the menu scrolls instead)
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.dataset.menu = "open"; // hides the phone "Book a call" bar (see globals.css)
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeMenu();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      delete document.body.dataset.menu;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, closeMenu]);

  return (
    // No blur while the menu is open: blur would trap the full-screen menu inside the header
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${onDark ? "theme-dark" : "theme-light"} ${open ? "border-transparent bg-surface" : `border-line bg-night/70 backdrop-blur-md ${clear}`}`}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <div className="flex min-w-0 items-center">
          {/* Already on Home: the logo glides back to the top (a link to the same page would do nothing) */}
          <Link
          href="/"
          aria-label="Scalewrk home"
          className="rise -m-1 inline-block p-1"
          onClick={(e) => {
            if (pathname !== "/") return;
            e.preventDefault(); // stops Next.js re-opening the same page, which cancels the scroll
            const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
          }}
        >
          <Logo />
        </Link>
          {/* Where the visitor is: "scalewrk.ai / for startups / how we compare", or "/ what we do" while scrolling Home */}
          {(page || section) && (
            <span className="ml-2.5 truncate font-mono text-sm text-muted sm:text-base">
              {page && (
                <>
                  <span aria-hidden="true">/ </span>
                  {/* Phones: only the section while scrolling, so it isn't cut off */}
                  <span className={section ? "hidden sm:inline" : "text-green"}>{page}</span>
                </>
              )}
              {section && (
                <>
                  <span aria-hidden="true">
                    {page && <span className="hidden sm:inline"> /</span>}
                    {page ? " " : "/ "}
                  </span>
                  <RollText text={section} className="text-green" />
                </>
              )}
            </span>
          )}
        </div>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => {
            const active = isActive(item, pathname);
            if (item.children) return <DropdownMenu key={item.href} item={item} pathname={pathname} active={active} />;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rise relative rounded-lg px-3 py-2 text-[15px] ${item.theme ?? ""} ${
                  active ? "font-medium text-brand" : "text-ink hover:text-brand"
                }`}
              >
                {item.label}
                {active && <ActiveBar />}
              </Link>
            );
          })}
          <Link href={bookingHref} className="btn btn-brand lift ml-3 inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-[15px] font-medium">
            <CalendarIcon /> Book a call
          </Link>
        </nav>

        <button
          type="button"
          className="rise -mr-2 flex h-11 w-11 items-center justify-center rounded-lg lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => (open ? closeMenu() : setOpenOn(pathname))}
        >
          {/* Three lines: the middle one fades out and the other two turn into an X */}
          <span className="relative block h-4 w-[18px]" aria-hidden="true">
            <span className={`absolute left-0 h-[1.5px] w-full rounded-full bg-ink transition-[top,transform] duration-300 ${iconOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-[2px]"}`} />
            <span className={`absolute top-1/2 left-0 h-[1.5px] w-full -translate-y-1/2 rounded-full bg-ink transition-opacity duration-200 ${iconOpen ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 h-[1.5px] w-full rounded-full bg-ink transition-[top,transform] duration-300 ${iconOpen ? "top-1/2 -translate-y-1/2 -rotate-45" : "top-[13px]"}`} />
          </span>
        </button>
      </div>

      {/* Phone menu, like apple.com: fills the screen below the header, big bold links that drop in one after another */}
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className={`menu-sheet ${closing ? "menu-closing" : ""} fixed inset-x-0 top-16 bottom-0 flex flex-col overflow-y-auto overscroll-contain bg-surface px-8 pt-4 pb-10 lg:hidden`}
        >
          {/* Links spread evenly over the screen height */}
          <ul className="flex flex-1 flex-col justify-evenly">
            {[{ href: "/", label: "Home" }, ...nav]
              .flatMap((item: NavItem) => (item.children ?? [item]).map((link) => ({ ...link, theme: item.theme })))
              .map((link, i) => {
                const active = pathname === link.href;
                return (
                  <li key={link.href} className={`menu-item ${link.theme ?? ""}`} style={{ animationDelay: `${i * 35 + 60}ms` }}>
                    <Link
                      href={link.href}
                      onClick={() => setOpenOn(null)}
                      aria-current={active ? "page" : undefined}
                      className={`block py-1.5 text-[28px] leading-tight font-semibold tracking-tight transition-colors ${
                        active ? "text-brand" : "text-ink hover:text-brand"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
          </ul>
          <div className="menu-item mt-8" style={{ animationDelay: `${(nav.length + 1) * 35 + 60}ms` }}>
            <Link href={bookingHref} onClick={() => setOpenOn(null)} className="btn btn-brand lift flex min-h-12 items-center justify-center gap-2 rounded-xl text-[15px] font-medium">
              <CalendarIcon /> Book a call
            </Link>
          </div>
        </nav>
      )}
      {/* Reading progress: a solid green line along the bottom of the bar (.scroll-progress in globals.css) */}
      <div aria-hidden="true" className="scroll-progress" />
    </header>
  );
}

// Gradient bar under the menu item for the page you're on
function ActiveBar() {
  return <span aria-hidden="true" className="absolute inset-x-3 -bottom-[13px] h-0.5 rounded-full bg-brand" />;
}

// A top-menu item with sub-pages (e.g. For Startups → How we work, Roles we hire).
// Clicking or tapping opens the list (it doesn't go to a page itself). It also opens on hover with a mouse.
// Closes when you pick a page, click outside or press Escape.
function DropdownMenu({ item, pathname, active }: { item: NavItem; pathname: string; active: boolean }) {
  // Remembers which page it was opened on, so it closes itself after navigating
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpenOn(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenOn(null);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const menuId = `menu-${item.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <div ref={box} className={`group relative ${item.theme ?? ""}`}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpenOn(open ? null : pathname)}
        className={`rise relative inline-flex items-center gap-1 rounded-lg px-3 py-2 text-[15px] ${
          active ? "font-medium text-brand" : "text-ink hover:text-brand"
        }`}
      >
        {item.label}
        <ChevronDown className={`h-4 w-4 transition group-hover:rotate-180 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
        {active && <ActiveBar />}
      </button>
      <div
        id={menuId}
        className={`absolute top-full left-1/2 z-50 w-52 -translate-x-1/2 pt-3 transition ${
          open ? "visible opacity-100" : "invisible opacity-0 group-hover:visible group-hover:opacity-100"
        }`}
      >
        <ul className="rounded-xl bg-surface p-1.5 shadow-lg ring-1 ring-line">
          {item.children?.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                onClick={() => setOpenOn(null)}
                aria-current={pathname === child.href ? "page" : undefined}
                className={`block rounded-lg px-3 py-2 text-[15px] hover:bg-brand-soft hover:text-brand-dark ${
                  pathname === child.href ? "font-medium text-brand" : "text-body"
                }`}
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
