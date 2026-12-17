import Link from "next/link";
import { Arrow, Section, SectionHeading } from "./ui";
import { TestimonialCarousel } from "./TestimonialCarousel";
import { visibleTestimonials } from "@/content/testimonials";

// Testimonials on the Home page. Hidden when there are none.
export function Testimonials({ tone = "white", stars }: { tone?: "white" | "mist"; stars?: number }) {
  if (visibleTestimonials.length === 0) return null;
  const hasExamples = visibleTestimonials.some((t) => t.example);
  return (
    <Section tone={tone} stars={stars}>
      <SectionHeading eyebrow="Testimonials" title="What founders and candidates say" />
      {hasExamples && (
        <p className="mt-4 w-fit rounded-full bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-200 ring-1 ring-amber-400/30">
          Example testimonials: real ones coming soon
        </p>
      )}
      <div className="mt-10">
        <TestimonialCarousel items={visibleTestimonials} />
      </div>
      <p className="mt-8 text-body">
        Worked with us?{" "}
        <Link href="/testimonial" className="inline-flex items-center gap-1.5 nudge font-medium text-brand hover:text-brand-dark">
          Share your experience <Arrow />
        </Link>
      </p>
    </Section>
  );
}
