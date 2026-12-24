import Link from "next/link";
import {
  UserRound,
  Handshake,
  HeartHandshake,
  ListChecks,
  Phone,
  Rocket,
  Sparkles,
  Target,
  UserCheck,
  Workflow,
} from "lucide-react";
import { FounderExperienceStrip, PlacementsSection } from "@/components/Credibility";
import { CtaBand } from "@/components/CtaBand";
import { HeroTerminal } from "@/components/HeroTerminal";
import { HeroVideo } from "@/components/HeroVideo";
import { HeroMotion } from "@/components/Motion";
import { RoleTiles, SeeAllRolesLink } from "@/components/RoleTiles";
import { quickRoles, showQuickRoles, showRolePreview } from "@/content/roles";
import { JobCard } from "@/components/JobCard";
import { Testimonials } from "@/components/Testimonials";
import { Arrow, CalendarIcon, Button, CheckList, Container, Section, SectionHeading } from "@/components/ui";
import { IconBadge } from "@/components/visuals";
import { ProcessCards } from "@/components/ProcessCards";
import { ScrollDots } from "@/components/ScrollDots";
import { bookingHref } from "@/content/site";
import { hasOpenJobs, latestJobs } from "@/content/jobs";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Scalewrk | Startup Tech Recruiter for Growing Companies",
  description:
    "Scalewrk is a startup recruiter for AI and engineering teams. We hire AI/ML, backend and founding engineers, plus sales teams, from pre-seed to Series C+. Focused on the San Francisco Bay Area and New York, hiring across the US and Canada.",
  path: "/",
  absoluteTitle: true,
});

// "What we do" section, right under the hero: one card per audience
const whatWeDo = [
  {
    icon: Rocket,
    theme: "theme-startup",
    audience: "For Startups",
    title: "Build your next great team",
    body: ["Specialized engineering, AI and go-to-market recruitment", "AI-powered sourcing and personalized screening", "End-to-end recruitment, from kickoff to signed offer"],
    href: "/startups",
    link: "Partner with us",
  },
  {
    icon: UserRound,
    theme: "theme-engineer",
    audience: "For Candidates",
    title: "Make your next career move count",
    body: ["Access opportunities at venture-backed startups", "Personalized matching based on your career goals", "Dedicated support throughout your interview journey"],
    href: "/engineers",
    link: "Explore opportunities",
  },
];

const steps = [
  // Same wording as the process on the For Startups page
  { icon: Phone, title: "Kickoff call", body: ["We learn your product, team and customers", "Who you need first"] },
  { icon: Target, title: "Plan the role", body: ["Skills and interview steps", "Pay and the pitch", "You approve it before we start"] },
  { icon: ListChecks, title: "Shortlist", body: ["5 to 10 strong people", "Notes on why each one fits"] },
  { icon: Handshake, title: "Interview and hire", body: ["We handle scheduling", "We collect feedback", "We help you make the offer"] },
];

const reasons = [
  {
    icon: Sparkles,
    title: "AI and engineering first",
    body: ["AI and software engineers are our main focus", "We also hire sales teams for startups"],
    versus: "Big agencies are spread thin.",
  },
  {
    icon: UserCheck,
    title: "Hands-on from day one",
    body: ["Punit runs every search", "With you from the first call to the signed offer"],
    versus: "Big agencies often pass you to a junior.",
  },
  {
    icon: HeartHandshake,
    title: "Here for the long run",
    body: ["We build a real relationship with your team", "We grow with you as your team keeps growing"],
    versus: "Many recruiters start from zero every time.",
  },
  {
    icon: Workflow,
    title: "Our own AI recruiting process",
    body: ["It helps us find and reach the right people faster"],
    versus: "Punit decides who you meet.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      {/* Background: the Earth clip (HeroVideo). "Screen" blending turns its black into the hero's navy.
          Phones: it sits under the buttons. Tablets up: it sits to the right and runs off the edge, so the middle of the clip
          (Earth, the skylines) clears the headline.
          The hero stays dark (theme-dark); the rest of the page is white. */}
      <section className="theme-dark relative overflow-hidden border-b border-line">
        <div aria-hidden="true" className="brand-glow absolute inset-0" />
        <HeroVideo className="hero-video absolute inset-x-0 bottom-0 h-80 w-full object-cover mix-blend-screen sm:inset-y-0 sm:right-auto sm:left-[30%] sm:h-full lg:left-[27%] lg:w-[87%]" />
        <Container className="relative pt-8 pb-72 sm:flex sm:min-h-[34rem] sm:items-center sm:py-24 lg:min-h-[min(44rem,calc(100svh-9rem))]">
          <div>
            <p data-hero="1" className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand-soft px-3 py-1 text-sm text-ink">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
              <span className="sm:hidden">Pre-seed to Series C+, US & Canada</span>
              <span className="hidden sm:inline">Pre-seed to Series C+ startups across the US & Canada</span>
            </p>
            {/* Hero pieces come in one after another on page load, in the order of data-hero (HeroMotion, GSAP) */}
            {/* One sentence per line, never wrapping (the size shrinks on small phones so it fits, and never grows past
                9vw on phones, even when someone sets a very large text size) */}
            <h1 className="mt-5 text-ink text-[min(clamp(1.75rem,9vw,2.75rem),9vw)] leading-[1.08] font-semibold tracking-tight sm:mt-6 sm:text-6xl">
              <span data-hero="2" className="block whitespace-nowrap">
                Built to <span className="text-gradient">Scale</span>.
              </span>
              <span data-hero="3" className="block whitespace-nowrap">
                Powered by <span className="text-gradient">Talent</span>.
              </span>
            </h1>
            <p data-hero="4" className="mt-3 max-w-xl text-lg leading-relaxed text-body text-pretty sm:text-xl">
              AI-powered sourcing. Human expertise.
            </p>
            {/* One button per audience: startups book a call, candidates go to For Candidates.
                Side by side on every screen; on phones they share the width and "Find a role" is shorter */}
            <div data-hero="5" className="mt-6 flex gap-2 sm:mt-8 sm:gap-3">
              <Button href={bookingHref} variant="brand" className="flex-1 sm:flex-none">
                <CalendarIcon /> Book a call
              </Button>
              <Button href="/engineers" variant="secondary" className="flex-1 sm:flex-none">
                <span className="sm:hidden">Find a role</span>
                <span className="hidden sm:inline">Find your next role</span> <Arrow />
              </Button>
            </div>
          </div>
        </Container>
        <HeroMotion />
      </section>

      {/* "Where our team has recruited" right under the hero, so trust comes first */}
      <FounderExperienceStrip />

      {/* What we do */}
      <Section tone="mist">
        {/* The terminal sums up Scalewrk beside the heading (under it on phones and tablets) */}
        <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
          <SectionHeading eyebrow="What we do" title="For startups and candidates" />
          <div className="theme-dark min-w-0 rounded-xl bg-transparent">
            <HeroTerminal />
          </div>
        </div>
        {/* Stacked on phones, side by side from tablets up */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {whatWeDo.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className={`lift group flex min-w-0 flex-col rounded-2xl border border-line bg-surface p-6 hover:border-brand/30 sm:p-8 ${item.theme}`}
            >
              <div className="flex items-center gap-4">
                <IconBadge icon={item.icon} size="lg" />
                <div>
                  <p className="text-sm font-medium text-brand">{item.audience}</p>
                  <p className="text-lg leading-tight font-semibold tracking-tight sm:text-xl">{item.title}</p>
                </div>
              </div>
              <CheckList items={item.body} className="mt-5 text-[15px] sm:text-base" />
              <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[15px] font-medium text-brand group-hover:text-brand-dark sm:text-base">
                {item.link} <Arrow />
              </span>
            </Link>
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

      {/* How it works */}
      <Section className="theme-startup">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="How it works" title="What happens after you book a call" />
          <Link href="/startups" className="shrink-0 inline-flex items-center gap-2 nudge font-medium text-brand hover:text-brand-dark">
            See the full process <Arrow />
          </Link>
        </div>
        <div className="mt-12">
          <ProcessCards steps={steps} cols={4} />
        </div>
      </Section>

      {/* Why Scalewrk */}
      <Section tone="mist" className="theme-startup">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Why Scalewrk"
            title="Why work with us"
            intro="Punit has recruited for tech companies since 2018, including TikTok, PayPal and Sully.ai."
          />
          <Link href="/startups#compare" className="shrink-0 inline-flex items-center gap-2 nudge font-medium text-brand hover:text-brand-dark">
            See how we compare <Arrow />
          </Link>
        </div>
        {/* Phones and tablets: swipeable row. Desktop: 2 by 2 */}
        <div id="why-cards" className="reveal-row no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:mt-12 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-2 lg:gap-4 lg:overflow-visible lg:px-0 lg:pb-0">
          {reasons.map((r) => (
            <div key={r.title} className="flex w-[82%] shrink-0 snap-start flex-col rounded-2xl bg-surface p-5 ring-1 ring-line sm:w-[60%] sm:p-8 lg:w-auto">
              <div className="flex items-center gap-4">
                <IconBadge icon={r.icon} size="lg" />
                <p className="text-xl leading-tight font-semibold tracking-tight">{r.title}</p>
              </div>
              <CheckList items={r.body} className="mt-4" />
              <div className="mt-auto pt-6">
                <p className="border-t border-line pt-4 text-sm leading-relaxed text-muted">{r.versus}</p>
              </div>
            </div>
          ))}
        </div>
        <ScrollDots targetId="why-cards" count={reasons.length} className="lg:hidden" />
      </Section>

      {/* Roles we hire (preview tiles). Hidden for now, see showRolePreview in roles.ts */}
      {showRolePreview && (
      <Section className="theme-startup">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="Roles we hire" title="Engineering and sales roles" intro="From AI engineers to founding account executives." />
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

      {/* Past placements, without company names (src/content/clients.ts) */}
      <PlacementsSection />

      {/* Testimonials (src/content/testimonials.ts): the opposite background of whatever section sits right
          before it (Why us is grey, Roles white, Latest jobs grey or white) */}
      <Testimonials tone={(hasOpenJobs ? (showRolePreview ? "mist" : "white") : showRolePreview ? "white" : "mist") === "mist" ? "white" : "mist"} />

      <CtaBand />
    </>
  );
}
