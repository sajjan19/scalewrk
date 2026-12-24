import { Building2, CircleCheck, Layers, MapPin, Rocket, ShieldCheck, TrendingUp } from "lucide-react";
import { Container, Section, SectionHeading } from "./ui";
import { DrawMotion, MarqueeMotion } from "./Motion";
import { ScrollDots } from "./ScrollDots";
import { IconBadge } from "./visuals";
import { placements, showPlacements } from "@/content/clients";
import { founders } from "@/content/founders";
import { alsoRecruitedFor } from "@/content/companyLogos";

// "Our team has recruited for" strip: company names as text with green "/" between them.
// The names scroll right to left in a loop (see .marquee in globals.css).
export function FounderExperienceStrip({ className = "" }: { className?: string }) {
  const companies = [...new Set([...founders.flatMap((f) => f.experienceAt), ...alsoRecruitedFor])];
  if (companies.length === 0) return null;
  // Repeat the logos so one set is wider than the screen, then show that set twice for a seamless loop
  const oneSet = Array.from({ length: 6 }, () => companies).flat();
  return (
    <section id="recruited-strip" className={`border-b border-line py-6 sm:py-8 ${className}`}>
      {/* Small label above the names, left-aligned with the page content */}
      <Container>
        <p className="eyebrow-code">our team has recruited for</p>
        {/* Screen readers get the plain list once; the moving logos are just for show */}
        <ul className="sr-only">
          {companies.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </Container>
      {/* Logos run the full width of the screen */}
      <div className="marquee mt-5 w-full" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {/* Company names as plain grey text with a green "/" between them (Cascadia style) */}
              {oneSet.map((c, i) => (
                <span key={i} className="flex shrink-0 items-center">
                  <span className="text-xl font-semibold tracking-tight whitespace-nowrap text-ink/75 sm:text-2xl">{c}</span>
                  <span className="px-8 font-mono text-lg text-green/60 sm:px-10 sm:text-xl">/</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <Container>
        <p className="mt-5 font-mono text-sm text-muted sm:text-base">
          Including <span className="text-ink">VC-backed startups</span>.
        </p>
      </Container>
      {/* Hovering slows the names down instead of stopping them */}
      <MarqueeMotion targetId="recruited-strip" />
    </section>
  );
}

// "Past placements" on Home: roles our team has filled, without company names (src/content/clients.ts)
const roleIcons = { rocket: Rocket, layers: Layers, shield: ShieldCheck };

export function PlacementsSection() {
  if (!showPlacements || placements.length === 0) return null;
  return (
    <Section>
      <SectionHeading eyebrow="Past placements" title="Roles our team has filled" />
      {/* Same card as "Why work with us" (icon box, title, list, line, note).
          Phones and tablets: swipeable row. Desktop: 3 across */}
      <ul id="placements" className="reveal-row no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:mt-12 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-4 lg:overflow-visible lg:px-0 lg:pb-0">
        {placements.map((p) => (
          <li key={p.role} className="flex w-[82%] shrink-0 snap-start flex-col rounded-2xl border border-line bg-surface p-5 sm:w-[60%] sm:p-8 lg:w-auto lg:p-5 xl:p-8">
            {/* min-h fits a two-line title, so the details start at the same height in every card */}
            <div className="flex min-h-19 items-center gap-4 lg:gap-3 xl:gap-4">
              <IconBadge icon={roleIcons[p.icon]} size="lg" />
              <div className="min-w-0">
                <p className="inline-flex items-center gap-1.5 text-sm font-medium text-green">
                  <CircleCheck data-draw className="h-4 w-4" aria-hidden="true" />
                  Filled
                </p>
                <p className="text-xl leading-tight font-semibold tracking-tight text-balance">{p.role}</p>
              </div>
            </div>
            {/* Stage, industry and location, one per line, each with its own icon */}
            <ul className="mt-4 space-y-3">
              {[
                { icon: TrendingUp, text: p.stage },
                { icon: Building2, text: p.industry },
                { icon: MapPin, text: p.location },
              ]
                .filter((f) => f.text)
                .map((f) => (
                  <li key={f.text} className="flex items-center gap-3 leading-relaxed text-body">
                    <f.icon className="h-4 w-4 flex-none text-brand" aria-hidden="true" />
                    {f.text}
                  </li>
                ))}
            </ul>
            {/* What the search needed. */}
            {p.note && <p className="mt-6 border-t border-line pt-4 text-sm leading-relaxed text-muted">{p.note}</p>}
          </li>
        ))}
      </ul>
      <ScrollDots targetId="placements" count={placements.length} className="lg:hidden" />
      {/* Each "Filled" tick draws itself once the panel is in view */}
      <DrawMotion targetId="placements" />
    </Section>
  );
}
