/*
  PAST PLACEMENTS (list on the Home page)
  ───────────────────────────────────────
  Roles Scalewrk's team has filled, before and since starting Scalewrk.
  Company names stay off the site (decided 2026-12-21). Keep the details broad too:
  a stage, a niche and a city together can be enough to work out who it is.

  The first role gets the big navy card, so put the strongest one first.

  `showPlacements`: false hides the whole section.
*/

export type Placement = {
  role: string;
  icon: "rocket" | "layers" | "shield"; // the icon box on the card
  stage?: string; // e.g. "Series B". Leave out if not confirmed
  industry?: string; // broad, e.g. "Fintech"
  location?: string; // e.g. "Remote"
  note?: string; // one line on what the search needed
};

export const showPlacements = true;

export const placements: Placement[] = [
  { role: "Founding Engineer", icon: "rocket", stage: "Seed", industry: "Legal AI", location: "New York, USA", note: "First engineering hire, in person. Needed a past founding engineer who had helped a startup reach its next round." },
  { role: "Staff Software Engineer, Platform", icon: "layers", stage: "Series B", industry: "Mortgage AI", location: "Remote, USA", note: "Senior platform experience and an extremely high engineering bar." },
  { role: "Senior Security Engineering Manager", icon: "shield", stage: "Series B", industry: "Enterprise AI", location: "Remote, USA", note: "Security depth and team leadership in one person." },
];
