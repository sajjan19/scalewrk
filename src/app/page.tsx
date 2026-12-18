import Image from "next/image";
import Link from "next/link";
import { FounderExperienceStrip } from "@/components/Credibility";
import { CtaBand } from "@/components/CtaBand";
import { HeroTerminal } from "@/components/HeroTerminal";
import { RoleTiles, SeeAllRolesLink } from "@/components/RoleTiles";
import { quickRoles, showQuickRoles, showRolePreview } from "@/content/roles";
import { JobCard } from "@/components/JobCard";
import { Testimonials } from "@/components/Testimonials";
import { Arrow, CalendarIcon, Button, Container, Section, SectionHeading } from "@/components/ui";
import { founders } from "@/content/founders";
import { bookingHref } from "@/content/site";
import { hasOpenJobs, latestJobs } from "@/content/jobs";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Scalewrk | Startup Tech Recruiter for Growing Companies",
  description:
    "Scalewrk is a startup tech recruiter for growing companies across the US and Canada. We hire engineers and sales teams, from AI/ML and backend to account executives, from pre-seed to Series C+.",
  path: "/",
  absoluteTitle: true,
});

// "What we do" section, right under the hero: one column per audience
const whatWeDo = [
  {
    audience: "For startups",
    title: "We hire your team for you",
    body: ["Tech and sales roles, plus any other role", "We find and screen every candidate", "We help you close the offer"],
    href: "/startups",
    link: "How we work with startups",
  },
  {
    audience: "For candidates",
    title: "We find your next startup",
    body: ["We learn what you want next", "We match you with startups that fit", "We guide you through every step"],
    href: "/engineers",
    link: "How we work with candidates",
  },
];

// A real sequence, so it gets step numbers. Same steps as the process on the For Startups page
const steps = [
  { title: "Kickoff call", body: "We learn what you're building and who you need first." },
  { title: "Plan the role", body: "Skills, interview steps, pay and the pitch. You approve it before we start." },
  { title: "Shortlist", body: "A few strong people, with notes on why each one fits." },
  { title: "Interview and hire", body: "We handle scheduling and feedback, then help you make the offer." },
];

const reasons = [
  {
    title: "Tech and sales experts",
    body: "Engineers and sales people are what we hire most. We can still hire for any role you need.",
    versus: "Big agencies are spread thin.",
  },
  {
    title: "Hands-on from day one",
    body: "Punit runs every search, from the first call to the signed offer.",
    versus: "Big agencies often pass you to a junior.",
  },
  {
    title: "Here for the long run",
    body: "We get to know your team and keep hiring with you as it grows.",
    versus: "Many recruiters start from zero every time.",
  },
];

// Start of a founder's bio for the short intro on Home: whole sentences until it's at least 100 characters
const shortBio = (text: string) => {
  let out = "";
  for (const sentence of text.split(/(?<=\.)\s/)) {
    if (out.length >= 100) break;
    out = out ? `${out} ${sentence}` : sentence;
  }
  return out;
};

export default function Home() {
  return (
    <>
      {/* Hero */}
      {/* Background: Cascadia's look, a faint line grid that fades out downwards with a soft green glow on top.
          The hero stays dark (theme-dark); the rest of the page is white. */}
      <section className="theme-dark relative overflow-hidden border-b border-line">
        <div aria-hidden="true" className="line-grid absolute inset-0" />
        <div aria-hidden="true" className="brand-glow absolute inset-0" />
        <Container className="relative grid items-center gap-8 pt-6 pb-5 sm:gap-12 sm:pt-20 sm:pb-24 lg:grid-cols-[1.15fr_1fr]">
          {/* Phones: this column fills the visible screen (below the header), so the two buttons sit right
              above the browser's bottom bar on first load. svh = the screen height with the browser bars showing */}
          <div className="flex min-h-[calc(100svh-4rem-2.75rem)] flex-col sm:block sm:min-h-0">
            <p style={{ "--d": "0ms" } as React.CSSProperties} className="hero-pop inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand-soft px-3 py-1 text-sm text-ink">
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-violet to-blue" aria-hidden="true" />
              <span className="sm:hidden">Pre-seed to Series C+, US and Canada</span>
              <span className="hidden sm:inline">Pre-seed to Series C+ startups across the US and Canada</span>
            </p>
            {/* Hero text pops up one piece at a time on page load (.hero-pop in globals.css; --d = delay) */}
            {/* One sentence per line, never wrapping (the size shrinks on small phones so it fits) */}
            <h1 className="mt-5 text-ink text-[clamp(1.75rem,9vw,2.75rem)] leading-[1.08] font-semibold tracking-tight sm:mt-6 sm:text-6xl">
              <span style={{ "--d": "120ms" } as React.CSSProperties} className="hero-pop block whitespace-nowrap">
                Built to <span className="text-gradient">Scale</span>.
              </span>
              <span style={{ "--d": "240ms" } as React.CSSProperties} className="hero-pop block whitespace-nowrap">
                Powered by <span className="text-gradient">Talent</span>.
              </span>
            </h1>
            <p style={{ "--d": "380ms" } as React.CSSProperties} className="hero-pop mt-3 max-w-xl text-lg leading-relaxed text-body text-pretty sm:text-xl">
              AI-powered sourcing. Human expertise.
            </p>
            {/* Phones: the terminal sits between the subheading and the buttons */}
            <div className="flex flex-1 items-center justify-center py-4 sm:hidden">
              <div style={{ "--d": "450ms", "--s": "0.96" } as React.CSSProperties} className="hero-pop w-full">
                <HeroTerminal />
              </div>
            </div>
            {/* One button per audience: startups book a call, candidates go to For Candidates.
                Side by side on every screen; on phones they share the width and "Find a role" is shorter */}
            <div style={{ "--d": "520ms" } as React.CSSProperties} className="hero-pop mt-2 flex gap-2 sm:mt-8 sm:gap-3">
              <Button href={bookingHref} variant="brand" className="flex-1 sm:flex-none">
                <CalendarIcon /> Book a call
              </Button>
              <Button href="/engineers" variant="secondary" className="flex-1 sm:flex-none">
                <span className="sm:hidden">Find a role</span>
                <span className="hidden sm:inline">Find your next role</span> <Arrow />
              </Button>
            </div>
          </div>

          {/* Tablets and desktop: the terminal sits beside the text. It pops up too, a little after the headline */}
          <div style={{ "--d": "300ms", "--s": "0.96" } as React.CSSProperties} className="hero-pop hidden sm:block">
            <HeroTerminal />
          </div>
        </Container>
      </section>

      {/* "Where our team has recruited" right under the hero, so trust comes first */}
      <FounderExperienceStrip />

      {/* What we do: two columns split by a thin line (no cards) */}
      <Section tone="mist">
        <SectionHeading eyebrow="What we do" title="We hire for startups and help people join them" />
        <div className="mt-10 grid border-t border-line sm:mt-12 sm:grid-cols-2">
          {whatWeDo.map((item, i) => (
            <div key={item.title} className={`py-8 sm:py-10 ${i === 0 ? "sm:pr-10" : "border-t border-line sm:border-t-0 sm:border-l sm:pl-10"}`}>
              <p className="font-medium text-muted">{item.audience}</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{item.title}</h3>
              <ul className="mt-5 space-y-2 text-lg text-body">
                {item.body.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <Link href={item.href} className="mt-6 inline-block font-medium text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand">
                {item.link}
              </Link>
            </div>
          ))}
        </div>

        {/* Quick look at the roles we often hire (list in roles.ts → quickRoles). Hidden for now */}
        {showQuickRoles && (
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <p className="shrink-0 text-sm font-medium text-muted">Roles we often hire:</p>
          <ul className="flex flex-wrap gap-2">
            {quickRoles.map((r) => (
              <li key={r} className="rounded-full bg-surface px-3 py-1 text-sm font-medium text-body ring-1 ring-line">
                {r}
              </li>
            ))}
          </ul>
        </div>
        )}
      </Section>

      {/* How it works: a numbered timeline, since it really is a sequence */}
      <Section>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="How it works" title="From first call to signed offer" />
          <Link href="/startups" className="shrink-0 font-medium text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand">
            See the full process
          </Link>
        </div>
        <ol className="mt-14 grid gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="relative border-t-2 border-line pt-8 sm:pr-8">
              <span className="absolute -top-[15px] left-0 flex h-7 w-7 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
                {i + 1}
              </span>
              <h3 className="text-xl font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-body">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Why Scalewrk: three short statements, no cards */}
      <Section tone="mist">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Why Scalewrk"
            title="Recruiting that knows engineering"
            intro="Tech and sales roles. Startups only. Every search run by a co-founder."
          />
          <Link href="/startups#compare" className="shrink-0 font-medium text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand">
            See how we compare
          </Link>
        </div>
        <div className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-12">
          {reasons.map((r) => (
            <div key={r.title} className="border-l-2 border-brand pl-6">
              <h3 className="text-xl font-semibold tracking-tight">{r.title}</h3>
              <p className="mt-3 text-lg leading-relaxed text-body">{r.body}</p>
              <p className="mt-4 text-muted">{r.versus}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* The two people you work with: real faces are what sets a two-founder firm apart from an agency */}
      <Section>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="The team" title="You'll work with Punit and Mandeep" />
          <Link href="/about" className="shrink-0 font-medium text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand">
            More about us
          </Link>
        </div>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:gap-16">
          {founders.map((f) => (
            <figure key={f.name} className="grid grid-cols-[7rem_1fr] items-start gap-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
              {f.photo && (
                <Image
                  src={f.photo}
                  alt={`${f.name}, ${f.title} at Scalewrk`}
                  width={600}
                  height={750}
                  className="aspect-[4/5] w-full rounded-lg bg-mist object-cover grayscale"
                  style={{ objectPosition: f.photoPosition ?? "50% 35%" }}
                />
              )}
              <figcaption>
                <p className="text-xl font-semibold tracking-tight">{f.name}</p>
                <p className="text-muted">{f.title}</p>
                <p className="text-muted">{f.location}</p>
                <p className="mt-3 leading-relaxed text-body">{shortBio(f.bio[0])}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* Roles we hire (preview tiles). Hidden for now, see showRolePreview in roles.ts */}
      {showRolePreview && (
      <Section className="theme-startup">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="Roles we hire" title="Engineering and sales roles" intro="From AI engineers to founding account executives. Need a different role? We can hire for that too." />
          <SeeAllRolesLink />
        </div>
        <RoleTiles />
      </Section>
      )}

      {/* Latest jobs (newest 3 from src/content/jobs.ts). Hidden until there are jobs */}
      {hasOpenJobs && (
      <Section tone={showRolePreview ? "mist" : "white"} className="theme-engineer">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="Latest jobs" title="Startups hiring now" intro="The newest roles we're hiring for." />
          <Link href="/jobs" className="shrink-0 inline-flex items-center gap-2 nudge font-medium text-brand hover:text-brand-dark">
            View all jobs <Arrow />
          </Link>
        </div>
        <ul className="mt-10 space-y-3">
          {latestJobs(3).map((job) => (
            <li key={job.slug}>
              <JobCard job={job} />
            </li>
          ))}
        </ul>
      </Section>
      )}

      {/* Testimonials (src/content/testimonials.ts): the opposite background of whatever section sits right
          before it (Why us is grey, Roles white, Latest jobs grey or white) */}
      <Testimonials tone={(hasOpenJobs ? (showRolePreview ? "mist" : "white") : showRolePreview ? "white" : "mist") === "mist" ? "white" : "mist"} />

      <CtaBand />
    </>
  );
}
