import type { LucideIcon } from "lucide-react";

export type ProcessStep = { icon?: LucideIcon; title: string; body: string[] };

/*
  A numbered timeline (For Startups "How a search works", For Candidates "How we work").
  The steps really are a sequence, so each gets a number on a shared line. No cards.
  - `cols`: steps per row on desktop (3 or 4). Tablets show 2 per row, phones stack them.
  - `ongoingLast`: mark the last step "Ongoing" (it repeats with every next hire).
  (`icon` is still accepted so existing step lists work, but it isn't drawn.)
*/
export function ProcessCards({ steps, cols = 3, ongoingLast = false }: { steps: ProcessStep[]; cols?: 3 | 4; ongoingLast?: boolean }) {
  const grid = cols === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";
  return (
    <ol className={`grid gap-y-12 sm:grid-cols-2 ${grid}`}>
      {steps.map((step, i) => {
        const ongoing = ongoingLast && i === steps.length - 1;
        return (
          <li key={step.title} className="relative border-t-2 border-line pt-8 sm:pr-8">
            <span className="absolute -top-[15px] left-0 flex h-7 w-7 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
              {i + 1}
            </span>
            <h3 className="text-xl font-semibold tracking-tight">
              {step.title}
              {ongoing && <span className="ml-2 text-base font-normal text-muted">(ongoing)</span>}
            </h3>
            <ul className="mt-2 space-y-1 leading-relaxed text-body">
              {step.body.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        );
      })}
    </ol>
  );
}
