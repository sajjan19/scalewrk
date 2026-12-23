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
      <Container>
        <p className="mt-5 font-mono text-sm text-muted sm:text-base">
          Clients include <span className="text-ink">VC-backed startups</span>.
        </p>
      </Container>
      {/* Hovering slows the names down instead of stopping them */}
      <MarqueeMotion targetId="recruited-strip" />
    </section>
  );
}

// "Past placements" on Home: roles our team has filled, without company names (src/content/clients.ts)
export function PlacementsSection() {
  if (!showPlacements || placements.length === 0) return null;
  return (
    <Section>
      <SectionHeading eyebrow="Past placements" title="Roles our team has filled" />
      {/* One panel, one row per role. Wide screens: the title on the left, then stage, industry and location in
          fixed columns, so every title fits on one line, every row is the same height and the details line up.
          Phones and tablets: each role stacked, details one per line */}
      <ul id="placements" className="mt-10 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
        {placements.map((p) => (
          <li
            key={p.role}
            className="flex flex-col p-6 sm:p-8 lg:grid lg:grid-cols-[minmax(0,1fr)_7.5rem_10rem_9.5rem] lg:items-center lg:gap-x-8 lg:py-7"
          >
            <div className="min-w-0">
              <p className="inline-flex items-center gap-1.5 text-sm font-medium text-green">
                <CircleCheck data-draw className="h-4 w-4" aria-hidden="true" />
                Filled
              </p>
              <p className="mt-2 text-xl leading-snug font-semibold tracking-tight text-balance text-ink sm:text-2xl">{p.role}</p>
            </div>
            {/* Stage, industry and location, each with its own icon: one per line when stacked, columns on wide screens */}
            <ul className="mt-4 space-y-1.5 text-body lg:contents">
              {[
                { icon: Rocket, text: p.stage, label: "Stage" },
                { icon: Building2, text: p.industry, label: "Industry" },
                { icon: MapPin, text: p.location, label: "Location" },
              ].map((f) => (
                <li key={f.label} className="flex items-center gap-2">
                  {f.text && (
                    <>
                      <f.icon className="h-4 w-4 flex-none text-brand" aria-hidden="true" />
                      <span>
                        <span className="sr-only">{f.label}: </span>
                        {f.text}
                      </span>
                    </>
                  )}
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
