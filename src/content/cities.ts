// City pages (each one lives at /tech-recruiter-<slug>). Used by the footer "Cities" list and the sitemap.
// To add a city: create src/app/tech-recruiter-<slug>/page.tsx (copy another city) and add it here.
// Off for now: every city page shows "page not found" and drops out of the footer and sitemap. Set to true to bring them back.
export const showCityPages = false;

export const cities = [
  { slug: "new-york", label: "New York" },
  { slug: "new-jersey", label: "New Jersey" },
  { slug: "boston", label: "Boston" },
  { slug: "chicago", label: "Chicago" },
  { slug: "austin", label: "Austin" },
  { slug: "san-francisco", label: "San Francisco" },
  { slug: "los-angeles", label: "Los Angeles" },
  { slug: "seattle", label: "Seattle" },
  { slug: "las-vegas", label: "Las Vegas" },
  { slug: "vancouver", label: "Vancouver" },
  { slug: "toronto", label: "Toronto" },
  { slug: "montreal", label: "Montreal" },
];
