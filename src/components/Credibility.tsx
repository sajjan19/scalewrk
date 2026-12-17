import Image from "next/image";
import { ArrowUpRight, Building2, CircleCheck, MapPin, Rocket } from "lucide-react";
import { Container, Text } from "./ui";
import { clients, showClients, type Client } from "@/content/clients";
import { founders } from "@/content/founders";
import { alsoRecruitedFor, companyLogos } from "@/content/companyLogos";

// "Our founders have recruited for" strip: past employers in brand colors (or official logo files).
// The logos scroll right to left in a loop (see .marquee in globals.css).
export function FounderExperienceStrip({ className = "" }: { className?: string }) {
  const companies = [...new Set([...founders.flatMap((f) => f.experienceAt), ...alsoRecruitedFor])];
  if (companies.length === 0) return null;
  // Repeat the logos so one set is wider than the screen, then show that set twice for a seamless loop
  const oneSet = Array.from({ length: 6 }, () => companies).flat();
  return (
    <section className={`border-b border-line py-6 sm:py-8 ${className}`}>
      {/* Small label centered above the logos, so they don't read as clients */}
      <Container>
        <p className="text-center text-sm font-medium text-brand">Where our team has recruited</p>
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
            <div key={copy} className="flex shrink-0 items-center gap-x-14 pr-14">
              {oneSet.map((c, i) => (
                <CompanyMark key={i} name={c} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// One company: official logo file, or brand symbol + name, or a placeholder letter tile
function CompanyMark({ name }: { name: string }) {
  const logo = companyLogos[name] ?? {};
  if (logo.image) {
    return <Image src={logo.image} alt="" width={140} height={36} loading="eager" className="h-8 w-auto shrink-0 object-contain" />;
  }
  return (
    <span className="flex shrink-0 items-center gap-2.5" style={logo.color ? { color: logo.color } : undefined}>
      {logo.iconPath && (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
          <path d={logo.iconPath} />
        </svg>
      )}
      {/* No logo file yet: just the company name */}
      <span className={`text-xl font-semibold tracking-tight whitespace-nowrap sm:text-2xl ${logo.color ? "" : "text-ink"}`}>
        <Text>{name}</Text>
      </span>
    </span>
  );
}

// "Recent placements" section: only real clients who agreed to be listed
export function ClientsSection() {
  const visible = showClients || process.env.NODE_ENV === "development";
  if (!visible || clients.length === 0) return null;
  return (
    <section className="tone-white py-12 sm:py-16">
      {/* Same small label as the logo strip, centered above the cards */}
      <Container className="relative">
        <p className="text-center text-sm font-medium text-brand">Recent placements</p>
        {clients.some((c) => c.name.startsWith("[")) && (
          <p className="mx-auto mt-2 w-fit rounded-full bg-amber-400/10 px-3 py-1 text-center text-xs font-medium text-amber-200 ring-1 ring-amber-400/30">
            Placeholder: client names coming soon
          </p>
        )}
        <ul className="mt-5 flex flex-wrap justify-center gap-4">
          {clients.map((client, i) => (
            <li key={i} className="w-full max-w-md">
              <ClientCard client={client} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

// One "Recent placements" card: company, the role we filled and a few facts.
// Only the company row links to their site (new tab) when `url` is set.
function ClientCard({ client }: { client: Client }) {
  // One fixed icon per kind of fact, so every card looks the same whatever the stage or industry:
  // rocket = stage, building = industry, pin = location
  const facts = [
    { icon: Rocket, text: client.stage },
    { icon: Building2, text: client.industry },
    { icon: MapPin, text: client.location },
  ].filter((f): f is { icon: typeof Rocket; text: string } => Boolean(f.text));
  const domain = client.url?.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

  return (
    <div className="lift block h-full w-full max-w-md rounded-2xl border border-line bg-surface p-6 text-left hover:border-brand/30">
      {/* Company: logo, name and website. Only the website link is clickable (opens their site in a new tab) */}
      <div className="flex items-start gap-4">
        <div className="flex min-w-0 items-center gap-3">
          {client.logo ? (
            <Image src={client.logo} alt="" width={96} height={96} className="h-12 w-12 flex-none rounded-xl object-cover" />
          ) : (
            <span className="btn-brand flex h-12 w-12 flex-none items-center justify-center rounded-xl text-lg font-semibold" aria-hidden="true">
              {client.name.charAt(0)}
            </span>
          )}
          <div className="min-w-0">
            <p className="text-lg leading-tight font-semibold tracking-tight text-ink">
              <Text>{client.name}</Text>
            </p>
            {client.url && domain && (
              <a
                href={client.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${domain} (opens in a new tab)`}
                className="group inline-flex items-center gap-0.5 text-sm text-muted transition-colors hover:text-brand"
              >
                {domain}
                <ArrowUpRight className="h-3.5 w-3.5 flex-none transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
        {/* Green "Filled" stamp, top right (just the check on very small phones, so it doesn't crowd the name) */}
        <span className="ml-auto inline-flex flex-none items-center gap-1 rounded-full bg-emerald-400/15 px-2.5 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-400/30 max-[380px]:px-1.5">
          <CircleCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="max-[380px]:sr-only">Filled</span>
        </span>
      </div>

      {/* The role we filled, as the headline of the card */}
      {client.role && (
        <div className="mt-6 border-t border-line pt-5">
          <p className="text-2xl font-semibold tracking-tight text-ink">{client.role}</p>
        </div>
      )}

      {/* Stage, industry and location as small chips */}
      {facts.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-1.5 sm:flex-nowrap">
          {facts.map((f) => (
            <li key={f.text} className="inline-flex items-center gap-1 rounded-full bg-surface px-2.5 py-1 text-[13px] whitespace-nowrap text-body ring-1 ring-line">
              <f.icon className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              <Text>{f.text}</Text>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
