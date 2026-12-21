/*
  PAST PLACEMENTS (list on the Home page)
  ───────────────────────────────────────
  Roles Scalewrk's team has filled, before and since starting Scalewrk.
  Company names stay off the site (decided 2026-12-21). Keep the details broad too:
  a stage, a niche and a city together can be enough to work out who it is.

  `showPlacements`: false hides the whole section.
*/

export type Placement = {
  role: string;
  stage?: string; // e.g. "Series B". Leave out if not confirmed
  industry?: string; // broad, e.g. "Fintech"
  location?: string; // e.g. "Remote"
};

export const showPlacements = true;

export const placements: Placement[] = [
  { role: "Founding Engineer", stage: "Seed", industry: "Legal AI", location: "New York, USA" },
  { role: "Staff Software Engineer, Platform", stage: "Series B", industry: "Mortgage AI", location: "Remote, USA" },
  { role: "Senior Security Engineering Manager", stage: "Series B", industry: "Enterprise AI", location: "Remote, USA" },
];
