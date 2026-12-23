import { Building2, CircleCheck, MapPin, Rocket } from "lucide-react";
import { Container, Section, SectionHeading } from "./ui";
import { DrawMotion, MarqueeMotion } from "./Motion";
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
      <Container className="mt-2 flex items-center justify-between gap-4">
        <p className="font-mono text-sm text-muted sm:text-base">
          Clients include <span className="text-ink">VC-backed startups</span>.
        </p>
        {/* Hovering slows the names down; this button stops them (for phones and keyboards too) */}
        <MarqueeMotion targetId="recruited-strip" className="-mr-2 px-2" />
      </Container>
    </section>
  );
}

// "Past placements" on Home: roles our team has filled, without company names (src/content/clients.ts)
export function PlacementsSection() {
  if (!showPlacements || placements.length === 0) return null;
  return (
    <Section>
      <SectionHeading eyebrow="Past placements" title="Roles our team has filled" />
      {/* One panel split into three columns on wide screens (stacked below that). Each column shares the panel's rows
          (subgrid), so the details line up even when one title wraps onto more lines than another */}
      <ul id="placements" className="mt-10 grid overflow-hidden rounded-2xl border border-line bg-surface lg:grid-cols-3">
        {placements.map((p) => (
          <li key={p.role} className="flex flex-col border-line p-6 not-first:border-t sm:p-8 lg:row-span-3 lg:grid lg:grid-rows-subgrid lg:gap-0 lg:not-first:border-t-0 lg:not-first:border-l">
            <p className="inline-flex items-center gap-1.5 text-sm font-medium text-green">
              <CircleCheck data-draw className="h-4 w-4" aria-hidden="true" />
              Filled
            </p>
            <p className="mt-3 text-xl leading-snug font-semibold tracking-tight text-ink sm:text-2xl">{p.role}</p>
            {/* Stage, industry and location, one per line, each with its own icon */}
            <ul className="mt-4 space-y-1.5 text-body">
              {[
                { icon: Rocket, text: p.stage },
                { icon: Building2, text: p.industry },
                { icon: MapPin, text: p.location },
              ]
                .filter((f) => f.text)
                .map((f) => (
                  <li key={f.text} className="flex items-center gap-2">
                    <f.icon className="h-4 w-4 flex-none text-brand" aria-hidden="true" />
                    {f.text}
                  </li>
                ))}
            </ul>
          </li>
        ))}
      </ul>
      {/* Each "Filled" tick draws itself once the panel is in view */}
      <DrawMotion targetId="placements" />
    </Section>
  );
}
