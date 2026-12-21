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
  company?: string; // broad description, e.g. "Series B fintech". Leave out if not confirmed
  location?: string; // e.g. "Remote"
};

export const showPlacements = true;

export const placements: Placement[] = [
  { role: "Founding Engineer", company: "Seed-stage AI startup", location: "New York, USA" },
  { role: "Staff Software Engineer, Platform", company: "Series B fintech", location: "Remote, USA" },
  { role: "Senior Engineering Manager", company: "Series B enterprise AI startup", location: "Remote, USA" },
];
