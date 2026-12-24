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
  note?: string; // one line on what the search needed
};

export const showPlacements = true;

export const placements: Placement[] = [
  { role: "Founding Engineer", stage: "Seed", industry: "Legal AI", location: "New York, USA", note: "Their first engineering hire, in person. They wanted someone who had been a founding engineer before and helped a startup reach its next round." },
  { role: "Staff Software Engineer, Platform", stage: "Series B", industry: "Mortgage AI", location: "Remote, USA", note: "A very senior platform hire. The engineering bar was extremely high." },
  { role: "Senior Security Engineering Manager", stage: "Series B", industry: "Enterprise AI", location: "Remote, USA", note: "They needed one person who knew security deeply and could lead a team." },
];
