import Image from "next/image";
import { Briefcase, Compass, GraduationCap, Mail, UserRound, Filter, Flag, Globe, HeartHandshake, MapPin, MessageCircle, Target } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { IconBadge } from "@/components/visuals";
import { CheckList, Container, PageHero, Section, SectionHeading, Text } from "@/components/ui";
import { isSet, site } from "@/content/site";
import { founderId, founders } from "@/content/founders";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Meet the Scalewrk team and read our mission and vision. Founded by Punit Singh and Mandeep Sajjan to help growing startups across the US and Canada hire engineers and salespeople.",
  path: "/about",
});

// Mission and vision (this used to be its own page at /mission, which now redirects here)
const statements = [
  {
    icon: Target,
    label: "Mission",
    text: "Help growing startups hire great engineers and salespeople. Help those people find the startup where they can do their best work.",
  },
  {
    icon: Compass,
    label: "Vision",
    text: "To be the first call a startup makes when it needs to grow its team and the first call a candidate makes when they want something new.",
  },
];

const values = [
  {
    icon: MessageCircle,
    title: "Honest",
    body: ["We tell founders when a role will be hard to fill", "We tell candidates when a job isn't right for them"],
  },
  {
    icon: Filter,
    title: "Selective",
    body: ["A few of the right people", "Not a long list of maybes", "Your time matters"],
  },
  {
    icon: HeartHandshake,
    title: "Here for the long run",
    body: ["We learn your company once", "We keep showing up", "Your recruiter for every tech and sales hire"],
  },
];

// Quick facts strip under the intro. Edit the year and city in src/content/site.ts
const facts = [
  { icon: Flag, label: "Founded", value: String(site.founded) },
  { icon: MapPin, label: "Based in", value: site.basedIn },
  { icon: Globe, label: "Hiring across", value: "US and Canada" },
  { icon: UserRound, label: "Focus", value: "Tech and sales" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Scalewrk"
        title={
          <>
            <span className="text-gradient">Meet the team</span> that matches startups with great people.
          </>
        }
        intro="We meet founders, engineers and sales people at tech events, through our network and online. Then we bring the right people together."
      />

      {/* Quick facts */}
      <section className="border-b border-line bg-mist py-6">
        <Container>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {facts.map((f) => (
              <li key={f.label} className="flex items-center gap-3">
                <IconBadge icon={f.icon} size="sm" />
                <div>
                  <p className="text-xs text-muted">{f.label}</p>
                  <p className="font-semibold">{f.value}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Sections alternate white and grey: facts (grey), mission (white), team (grey), how we work (white) */}
      {/* Mission and vision */}
      <Section id="mission" className="scroll-mt-16">
        <SectionHeading eyebrow="Mission & Vision" title="Why Scalewrk exists" />
        <div className="mt-10 grid gap-4 sm:mt-12 lg:grid-cols-2">
          {statements.map((s) => (
            <div key={s.label} className="flex flex-col rounded-2xl bg-surface p-5 ring-1 ring-line sm:p-8">
              <div className="flex items-center gap-4">
                <IconBadge icon={s.icon} size="lg" />
                <p className="text-xl leading-tight font-semibold tracking-tight">{s.label}</p>
              </div>
              <p className="mt-4 text-lg leading-relaxed text-body">{s.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="mist">
        <SectionHeading eyebrow="Our team" title="Who you'll work with" />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {founders.map((f) => (
            <article key={f.name} id={founderId(f.name)} className="flex scroll-mt-24 flex-col rounded-2xl bg-surface p-6 ring-1 ring-line sm:p-8">
              {f.photo ? (
                <Image
                  src={f.photo}
                  alt={`${f.name}, ${f.title} at Scalewrk`}
                  width={1200}
                  height={1200}
                  quality={90}
                  sizes="(min-width: 1152px) 520px, (min-width: 768px) 45vw, 100vw"
                  className="aspect-square w-full rounded-xl bg-mist object-cover"
                  style={{ objectPosition: f.photoPosition ?? "50% 35%" }}
                />
              ) : (
                <div
                  className="flex aspect-square w-full items-center justify-center rounded-xl bg-gradient-to-br from-violet to-blue text-5xl font-semibold text-white"
                  aria-hidden="true"
                  title="PLACEHOLDER: founder photo"
                >
                  {f.initials}
                </div>
              )}
              <div className="mt-6">
                <h3 className="text-2xl font-semibold tracking-tight">{f.name}</h3>
                <p className="mt-1 font-medium text-brand">{f.title}</p>
                {/* Location with a pin icon */}
                <p className="mt-2 flex items-center gap-1.5 text-sm text-body">
                  <MapPin className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  <Text>{f.location}</Text>
                </p>
              </div>

              <div className="mt-6 space-y-4 leading-relaxed text-body">
                {f.bio.map((para, i) => (
                  <p key={i}>
                    <Text>{para}</Text>
                  </p>
                ))}
              </div>

              {/* Background: companies recruited for, past jobs and schools, one per row with a small icon */}
              {(f.experienceAt.length > 0 || (f.previouslyAt?.length ?? 0) > 0 || (f.education?.length ?? 0) > 0) && (
                <div className="mt-6">
                  <p className="text-sm font-medium text-ink">Background</p>
                  <ul className="mt-3 space-y-3">
                    {[
                      ...f.experienceAt.map((name) => ({ name, detail: "Recruiting", icon: Briefcase })),
                      ...(f.previouslyAt ?? []).map((item) => ({ ...item, icon: Briefcase })),
                      ...(f.education ?? []).map((item) => ({ ...item, icon: GraduationCap })),
                    ].map((item) => (
                      <li key={item.name} className="flex items-start gap-3">
                        <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-brand-soft text-brand">
                          <item.icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <span className="min-w-0 pt-0.5">
                          <span className="block text-sm leading-snug font-medium text-ink">{item.name}</span>
                          {item.detail && <span className="mt-0.5 block text-sm leading-snug text-muted">{item.detail}</span>}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {f.outsideWork.length > 0 && (
                <div className="mt-6">
                  <p className="text-sm font-medium text-ink">Outside of work</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {f.outsideWork.map((item) => (
                      <li key={item.label} className="inline-flex cursor-default items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-sm text-brand-dark ring-1 ring-transparent transition duration-200 hover:-translate-y-0.5 hover:bg-surface hover:shadow-[0_6px_16px_-6px_rgba(79,70,229,0.45)] hover:ring-brand/30 motion-reduce:hover:translate-y-0">
                        <item.icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                        {item.label}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Email and LinkedIn, side by side */}
              <div className="mt-auto grid grid-cols-2 gap-3 pt-6">
                <a
                  href={`mailto:${isSet(f.email) ? f.email : site.email}`}
                  className="lift inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 font-medium text-ink hover:border-brand/40 hover:text-brand"
                >
                  <Mail className="h-5 w-5 text-brand" aria-hidden="true" />
                  Email
                </a>
                <a
                  href={f.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${f.name} on LinkedIn (opens in a new tab)`}
                  className="lift inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 font-medium text-ink hover:border-brand/40 hover:text-brand"
                >
                  {/* LinkedIn blue */}
                  <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#0a66c2]" fill="currentColor" aria-hidden="true">
                    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
                  </svg>
                  LinkedIn
                </a>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="How we work" title="What founders can count on" />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="rounded-2xl bg-surface p-6 ring-1 ring-line">
              <div className="flex items-center gap-4">
                <IconBadge icon={v.icon} size="lg" />
                <p className="text-xl leading-tight font-semibold tracking-tight">{v.title}</p>
              </div>
              <CheckList items={v.body} className="mt-4" />
            </div>
          ))}
        </div>
      </Section>

      <CtaBand title="Let's meet." body="Talk with the Scalewrk team." />
    </>
  );
}
