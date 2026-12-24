import {
  Handshake,
  ListChecks,
  Phone,
  Repeat,
  Search,
  Target,
} from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { ProcessCards } from "@/components/ProcessCards";
import { CalendarIcon, Button, PageHero, Section, SectionHeading } from "@/components/ui";
import { YesNo } from "@/components/visuals";
import { bookingHref } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { FaqList } from "@/components/FaqList";
import { SequenceMotion } from "@/components/Motion";

export const metadata = pageMetadata({
  title: "Technical Recruiter for Growing Startups",
  description:
    "A technical recruiter for startups in the San Francisco Bay Area, New York and across the US and Canada. We hire AI and software engineers, plus sales teams, from pre-seed to Series C+.",
  path: "/startups",
});

const process = [
  { icon: Phone, title: "Kickoff call", body: ["We learn your product, team and customers", "Who you need first"] },
  { icon: Target, title: "Plan the role", body: ["Skills and interview steps", "Pay and how to sell the role", "You approve it before we start"] },
  { icon: Search, title: "Find people", body: ["People who aren't on job boards", "We screen every one first"] },
  { icon: ListChecks, title: "Shortlist", body: ["5 to 10 strong people", "Notes on why each one fits"] },
  { icon: Handshake, title: "Interview and hire", body: ["We handle scheduling", "We collect feedback", "We help you make the offer"] },
  { icon: Repeat, title: "Stay with you", body: ["We already know your team", "Your next hire starts faster"] },
];

const columns = ["In-house only", "Big agency", "Scalewrk"];

const comparison: { label: string; values: [boolean, string][] }[] = [
  {
    label: "Specializes in startup hiring",
    values: [
      [false, "Hires for every role"],
      [false, "Every industry"],
      [true, "AI, engineering and sales at startups"],
    ],
  },
  {
    label: "Who runs your search",
    values: [
      [false, "Often the founders"],
      [false, "Often a junior recruiter"],
      [true, "Punit, start to finish"],
    ],
  },
  {
    label: "Your shortlist",
    values: [
      [false, "Whoever applies"],
      [false, "Lots of resumes"],
      [true, "5 to 10 people who fit"],
    ],
  },
  {
    label: "Understands startups",
    values: [
      [true, "Yes, but limited reach"],
      [false, "Often not"],
      [true, "Stage, equity and risk"],
    ],
  },
  {
    label: "Updates",
    values: [
      [false, "You track it yourself"],
      [false, "Often long silences"],
      [true, "Every week, even with no news"],
    ],
  },
];

const faqs = [
  {
    q: "What roles do you hire for?",
    a: "Mostly AI and engineering: AI/ML, founding engineers, full stack, backend, frontend, data, hardware and engineering leaders. We also hire sales teams: account executives, SDRs, customer success, RevOps, marketing and sales leaders.",
  },
  {
    q: "Where are the startups you work with?",
    a: "Our main focus is the San Francisco Bay Area and New York. We also hire across the rest of the US and Canada, for remote, hybrid and in-office roles.",
  },
  {
    q: "How fast will we see candidates?",
    a: "Usually within a week of agreeing on the role. If it will be hard to fill, we'll tell you up front.",
  },
  {
    q: "Can you work with our in-house recruiter?",
    a: "Yes. We can take your hardest engineering and sales roles while your team handles the rest.",
  },
  {
    q: "What does it cost?",
    a: "We charge a percentage of the hire's first-year salary. You only pay when you hire someone.",
  },
];

export default function StartupsPage() {
  return (
    <div className="theme-startup">
      <PageHero
        eyebrow="For founders and CEOs"
        title={
          <>
            Your hiring partner from <span className="text-gradient">seed to scale</span>
          </>
        }
      >
        <Button href={bookingHref} variant="brand">
          <CalendarIcon /> Book a call
        </Button>
      </PageHero>

      {/* Process */}
      <Section>
        <SectionHeading eyebrow="Our process" title="How a search works" intro="Punit has recruited for tech companies since 2018, including TikTok, PayPal and Sully.ai." />
        <div className="mt-12">
          <ProcessCards steps={process} cols={3} ongoingLast />
        </div>
      </Section>

      {/* Comparison */}
      <Section tone="mist" id="compare">
        <SectionHeading eyebrow="How we compare" title="In-house, big agency or Scalewrk?" intro="Your three ways to hire, side by side." />

        {/* Phones: one card per option */}
        <div className="mt-10 space-y-4 md:hidden">
          {columns.map((col, c) => (
            <div key={col} className={`rounded-2xl bg-surface p-6 ${c === 2 ? "ring-2 ring-brand" : "ring-1 ring-line"}`}>
              <p className="text-lg font-semibold">{col}</p>
              <ul className="mt-4 space-y-3 text-body">
                {comparison.map((row) => (
                  <li key={row.label}>
                    <YesNo yes={row.values[c][0]}>{row.values[c][1]}</YesNo>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Tablet and up: grid */}
        {/* The Scalewrk column fills in row by row once the table is in view (SequenceMotion) */}
        <div id="compare-table" className="mt-12 hidden overflow-hidden rounded-2xl bg-surface ring-1 ring-line md:block">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-line">
                <th className="w-1/4 p-5" />
                {columns.map((col, c) => (
                  <th key={col} scope="col" className={`border-l border-line p-5 font-semibold ${c === 2 ? "btn-brand" : ""}`}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.label} className="border-b border-line last:border-0">
                  <th scope="row" className="p-5 text-sm font-medium">
                    {row.label}
                  </th>
                  {row.values.map(([yes, text], c) => (
                    <td key={c} className={`border-l border-line p-5 text-[15px] ${c === 2 ? "bg-brand-soft/60 font-medium text-ink" : "text-body"}`}>
                      {c === 2 ? (
                        <span data-seq className="block">
                          <YesNo yes={yes}>{text}</YesNo>
                        </span>
                      ) : (
                        <YesNo yes={yes}>{text}</YesNo>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <SequenceMotion targetId="compare-table" />
      </Section>

      {/* FAQ */}
      <Section tone="mist">
        <SectionHeading eyebrow="FAQ" title="Questions founders ask us" />
        <FaqList faqs={faqs} />
      </Section>

      <CtaBand />
    </div>
  );
}
