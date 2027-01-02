import { Building2, CircleCheck, Layers, MapPin, Rocket, ShieldCheck, TrendingUp } from "lucide-react";
import { Container, Section, SectionHeading } from "./ui";
import { DrawMotion, MarqueeMotion, StackMotion } from "./Motion";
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
        <p className="font-medium text-body">Our team has recruited for</p>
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
        <p className="mt-5 text-body">
          Including <span className="font-medium text-ink">VC-backed startups</span>.
        </p>
      </Container>
      {/* Hovering slows the names down instead of stopping them */}
      <MarqueeMotion targetId="recruited-strip" />
    </section>
  );
}

// "Past placements" on Home: roles our team has filled, without company names (src/content/clients.ts)
const roleIcons = { rocket: Rocket, layers: Layers, shield: ShieldCheck };

// Three cards of the same size, side by side on computers and one under the other on tablets.
// Phones: the cards stack like a deck as you scroll (card-stack in globals.css, StackMotion in Motion.tsx).
export function PlacementsSection() {
  if (!showPlacements || placements.length === 0) return null;
  return (
    <Section>
      <SectionHeading title="Roles our team has filled" />
      <ul id="placements" className="card-stack mt-10 grid auto-rows-fr gap-4 sm:mt-12 lg:grid-cols-3">
        {placements.map((p) => {
          const facts = [
            { icon: TrendingUp, text: p.stage },
            { icon: Building2, text: p.industry },
            { icon: MapPin, text: p.location },
          ].filter((f) => f.text);
          return (
            <li key={p.role} className="flex">
              <div data-stack-card className="flex w-full flex-col rounded-2xl border border-line bg-surface p-6 xl:p-8">
              <div className="flex items-start justify-between">
                <IconBadge icon={roleIcons[p.icon]} size="lg" />
                <p className="inline-flex items-center gap-1.5 text-sm font-medium text-green">
                  <CircleCheck data-draw className="h-4 w-4" aria-hidden="true" />
                  Filled
                </p>
              </div>
              {/* Room for two lines, with one-line titles at the bottom, so the details line up across the cards */}
              <div className="mt-6 flex items-end lg:min-h-15">
                <h3 className="text-2xl leading-tight font-semibold tracking-tight text-balance">{p.role}</h3>
              </div>
              <ul className="mt-5 space-y-2.5 text-body">
                {facts.map((f) => (
                  <li key={f.text} className="flex items-center gap-3">
                    <f.icon className="h-4 w-4 flex-none text-brand" aria-hidden="true" />
                    {f.text}
                  </li>
                ))}
              </ul>
              {p.note && <p className="mt-6 border-t border-line pt-5 text-[15px] leading-relaxed text-body">{p.note}</p>}
              </div>
            </li>
          );
        })}
      </ul>
      {/* Each "Filled" tick draws itself once the panel is in view */}
      <DrawMotion targetId="placements" />
      <StackMotion targetId="placements" />
    </Section>
  );
}
