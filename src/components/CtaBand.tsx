import { bookingHref } from "@/content/site";
import { Arrow, CalendarIcon, Button, Container } from "./ui";

// Dark "Book a call" band used at the bottom of most pages (stays dark on the white pages).
// Pass `action` to use a different button (e.g. "Share your profile" on candidate pages).
export function CtaBand({
  title = "Hiring? Let's talk",
  body = "Tell us what you're building and we'll help you find the people to build and sell it.",
  action,
  className = "",
}: {
  title?: string;
  body?: string;
  action?: { href: string; label: string };
  className?: string;
}) {
  return (
    <section className={`py-16 sm:py-20 ${className}`}>
      <Container>
        <div className="theme-dark relative overflow-hidden rounded-3xl border border-line bg-night px-6 py-12 text-white sm:px-12 sm:py-16">
          <div className="relative lg:flex lg:items-center lg:justify-between lg:gap-12">
            <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/75 text-pretty">{body}</p>
            </div>
            {action ? (
              <Button href={action.href} variant="brand" className="mt-8 w-full shrink-0 sm:w-auto lg:mt-0">
                {action.label} <Arrow />
              </Button>
            ) : (
              <Button href={bookingHref} variant="brand" className="mt-8 w-full shrink-0 sm:w-auto lg:mt-0">
                <CalendarIcon /> Book a call
              </Button>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
