# Scalewrk website: project notes

Running source of truth for the scalewrk.ai marketing site. Update this file with every change.

_Last updated: 2026-10-10_

---

## 1. Approved plan (summary)

Marketing site for **Scalewrk** (legal name **Scalewrk Talent**, domain **scalewrk.ai**): a tech recruiting firm for growing startups in the US and Canada, seed through Series C+. (Originally US-only; Canada added 2026-10-11 at the user's request.)

**Audiences, in priority order**
1. US startup founders/CEOs checking us out on their phone after an event, a LinkedIn/X post, or outreach. They should get it in 5 seconds and book in one tap.
2. Referral partners: VC platform/talent teams, accelerators, startup lawyers, fractional CFOs.
3. Engineers looking for startup roles.

**Tech:** Next.js 16 (App Router) + Tailwind CSS v4 + TypeScript. All pages are static, exported as plain files (`output: "export"`) and hosted on Cloudflare. No backend: forms go to a form service (Formspree) and booking goes to Calendly.

---

## 2. Site map

| Route | Purpose | In nav | In sitemap |
|---|---|---|---|
| `/` | Home: hero, founders' experience strip, clients (placeholder), who we work with (stages), how it works (4 steps), roles, latest 3 jobs, why Scalewrk, founder credibility, partner/engineer split, CTA | Logo | Yes |
| `/startups` | For founders: 6-step process, in-house vs. agency vs. Scalewrk comparison, fee-per-hire engagement model (pricing placeholders), FAQ | Yes | Yes |
| `/jobs` | Jobs board with filters (from `src/content/jobs.ts`) + "share your profile" prompt | Yes | Yes |
| `/roles` | Link to /jobs, then 20 role families (9 marked `featured` show on Home) with top 3 common titles, key skills, "what we look for", a "Hire for [role name]" button, "See open jobs for [role name]" (links to /jobs?role=slug) or "Share your profile" when the role has no jobs, and an open jobs count (real jobs only); jump links | Yes | Yes |
| `/mission` | Redirects to `/about#mission` (Mission & Vision now lives on the About page) | No | No |
| `/tech-recruiter-new-york` | City page for New York startups (SEO): how we help, featured roles, New York jobs (location "New York, NY"), engineer block, FAQ. Linked from the footer | Yes | Yes |
| `/partners` | VCs, accelerators, lawyers, fractional CFOs: how we support, why refer, how referrals work, partner form | Yes | Yes |
| `/engineers` | Candidate pitch + profile form (LinkedIn required, current location, how they want to work, where they'd like to work, open to relocating, resume upload or link) | Yes | Yes |
| `/about` | Headline "Meet the team that matches startups and engineers", quick facts strip (Founded 2026, Vancouver, US and Canada, engineers only, fee per hire), founder cards (Punit first) with bio, experience, outside-of-work tags and a "Book a call with …" button, values | Yes | Yes |
| `/book-a-call` | Headline for both sides ("your next hire or your next role"), "Hiring engineers?" / "Looking for your next role?" cards, Calendly embed (`#book`) | "Book a call" buttons | Yes |
| `/contact` | "Get in touch": email, phone, "Prefer to talk? Book a call" link, referral line, contact form | Header, footer | Yes |
| `/jobs/<slug>` | One page per job listing: company (described, not named), what you'll do, needs, nice to have, interview steps, summary box + Apply (prefills the engineers form) | Via Jobs page | Real jobs only |
| `/meet` | Event QR-code landing page: "Great meeting you", booking, save contact (vCard) | No | **No** (`noindex`) |
| `/testimonial` | Form for clients, engineers and partners to send a testimonial (type, name, title, company, quote, rating, how to credit, permission checkbox) | Footer ("Leave a testimonial") + Home testimonials section | **No** (`noindex`) |
| `/privacy` | Short privacy note (needs legal review) | Footer | Yes |

Every "Book a call" button links to `/book-a-call` (`bookingHref` in site.ts). On phones, a sticky "Book a call" bar slides up once you start scrolling and hides at the top of the page (not shown on `/book-a-call`, `/meet`, `/testimonial`; job pages say "Apply for this role", `/jobs` says "Share your profile", `/engineers` says "View all jobs").

---

## 3. Design direction: A, "Signal" (light)

> **2026-12-18 redesign (less template-looking, Home sections later undone):** The Home sections below the hero went back to the earlier card versions (and example testimonials show again); the hero, footer and site-wide styles (fonts, navy, no gradient word, no arrows, calm motion) were kept. fonts are Schibsted Grotesk (text) and IBM Plex Mono (terminal and "//" labels only). Dark parts use navy #0b1433 (a black made from Persian blue) instead of plain near-black. Headlines are one colour (no highlighted word; .text-gradient now inherits). No scroll fade-ins, no hover lifts, no arrows after links (Arrow renders nothing). Home: "What we do" is two columns split by a line, "How it works" is a numbered timeline, "Why Scalewrk" is three statements with a blue left rule, and a new team section shows Punit and Mandeep (black-and-white photos, start of each bio). Example testimonials hidden (showExampleTestimonials = false). Slogan "Built to Scale. Powered by Talent." kept. Other pages still use cards and could get the same treatment.
>
> **2026-12-18 update:** Persian blue (#1c39bb; #6a86f5 for text on dark) and Persian green (#00a693; #00796b for text on white). Pages are white (`.theme-light` on <main>); the Home hero, city photo heroes, the "Book a call" band and the footer stay dark (`.theme-dark`). The nav bar is see-through frosted glass that turns dark or white to match the section under it (useDarkBehind in Header.tsx) and shows the page name after the logo ("scalewrk.ai / about"). Recruited-for strip is text names with green slashes plus "Clients include VC-backed startups." "By the numbers" removed from Home. Stages are "pre-seed to Series C+".
>
> **Colours since 2026-12-17 (later the same day):** blue is the main colour (#60a5fa for links and highlighted words; solid #2563eb "Book a call" buttons with white text) and green (#4ade80) is the second colour: the hero glow and terminal glow, the terminal prompt, and the section labels. Section labels look like code comments ("// what we do", green, monospace, lowercase; `.eyebrow-code`). No gradients in text; the S logo is #3b82f6 to #22c55e. Page tops (PageHero) show the "// label" and one title, with no line under the title. Token names: `--color-violet` is the blue gradient start and `--color-blue` is the green gradient end.
>
> **Replaced on 2026-12-17 by the Cascadia theme:** dark only (page #09090b, cards #0f1012, every other section #15161a), the purple-to-blue logo gradient as the accent (#8b4dff to #2f7dff; links #8b7cff), Geist. Hero: faint line grid with a purple and blue glow and the terminal box (HeroTerminal.tsx) instead of the night sky and bridge. Purple-to-blue S logo, wordmark "scalewrk.ai", purple-to-blue reading-progress line under the header. Token names in globals.css were kept (`text-ink` is now the light text colour). The table below is the old light theme, kept for reference.

Light, crisp, startup-feel; matches the logo. The logo gradient is used sparingly (mark, one headline word, glows).

| Token | Hex | Use |
|---|---|---|
| `ink` | `#0B1020` | Headlines, primary buttons, dark CTA band, footer |
| `body` | `#475569` | Paragraph text |
| `muted` | `#64748B` | Captions, labels |
| `line` | `#E6E8F0` | Borders |
| `mist` | `#F5F7FB` | Alternating section background |
| `brand` | `#4F46E5` | Links, eyebrows, focus rings |
| `.btn-brand` | violet → blue gradient; on hover it slides to blue → violet | All "Book a call" buttons (calendar icon in front, `CalendarIcon` in `ui.tsx`) and other gradient buttons/badges |
| Hover lift on everything clickable | `.lift` (globals.css): rises 2px with a soft shadow, for buttons, cards and tiles (role cards, job cards, partner/engineer cards, carousel arrows, /meet buttons). `.rise`: same 2px rise without a shadow, for text links, nav links, footer links, pills and chips. Links inside sentences don't move. Off for reduced motion | User asked for everything clickable to pop on hover |
| Secondary buttons | `ink` (near-black) fill, white text | User's choice. Same size and shape as the gradient "Book a call" buttons (e.g. "Roles we hire", "Meet the founders") |
| `violet` → `blue` | `#7A2FF5` → `#0D6EFD` | Logo gradient |

- **Font:** Geist (via `next/font`, self-hosted at build time). Headlines semibold with tight tracking.
- **Logo:** the "S" ribbon mark was redrawn as SVG from the supplied logo (`src/lib/brand.ts`). The wordmark is set in Geist ("**scalewrk** talent"). "(powered by wrangle.ai)" was removed as requested.
- Tokens live in `src/app/globals.css` (`@theme`), so a change there applies site-wide.

---

## 4. Key decisions and why

| Decision | Why |
|---|---|
| All editable content in `src/content/` (`site.ts`, `roles.ts`, `founders.ts`) | Easy to edit without touching layout code |
| `[Square brackets]` in content render as a highlighted placeholder | Placeholders can't slip onto the live site unnoticed |
| Fee-per-hire model; exact terms are placeholders | User confirmed fee per hire; numbers TBD |
| No testimonials, logos, stats, or named partners | Rule: nothing invented. Add real ones when available |
| TikTok etc. appear only as "Punit has recruited for…" | They're founders' past work, not Scalewrk clients |
| Home hero card: title "We track every role from plan to offer", 4 roles with a 4-step progress bar each, "One recruiting partner for every engineering role." at the bottom | Illustrative demo of the process, not real searches. Made clearer after the user asked what it was |
| Bios avoid pronouns | Pronouns not confirmed; safe default |
| Founder photos shown as supplied (no filter) | User asked to keep Mandeep's photo in color. Punit's original is black and white. Photos are 4:3 on About, served at quality 90 (`images.qualities` in `next.config.ts`) |
| Cache Components turned off in `next.config.ts` | Site is fully static; the classic model is simpler to edit |
| Cloudflare Web Analytics (Vercel Analytics removed in the Cloudflare move) | Cookie-free, so no consent banner needed |
| One social preview image per page (`opengraph-image.tsx`) | Strong, page-specific link cards on LinkedIn, X, and Slack. Generated at build time with Geist fonts from `src/assets/fonts/` |
| `site.url` is fixed to https://scalewrk.ai | Link previews, canonical URLs and the sitemap always use the live domain |
| "Why Scalewrk" (Home) built on 3 pillars: engineers only with an AI/ML edge, co-founder runs every search, in-person long-term partner | Strongest, hardest-to-copy differentiators. Fee per hire kept as a supporting line because it's standard for contingency recruiting. No speed promises until confirmed |
| No comma before "and" anywhere on the site (e.g. "A, B and C") | User's style preference. Keep it for all new copy |
| Plain, simple English with short sentences | User preference. Easier to read fast on a phone |
| Icons from `lucide-react` (lucide.dev/icons) | More visual and less text. Shared visuals live in `src/components/visuals.tsx` (`IconBadge`, `StepTimeline`, `YesNo`) |
| Nav: hover = purple text and a small lift (no background); current page = purple text + gradient bar (mobile: purple text + dot) | User asked for clearer hover and active states, then for no background box |
| Job listings use placeholder names (Company A, B…) plus a description of what the company does | User asked for a company name on each listing. Placeholders avoid inventing real-looking companies; swap in real names when clients agree |
| 14 EXAMPLE job listings (placeholder names Company A–N), each labeled "Example listing" and `noindex` | User asked to preview the job board. Fictional, not real openings. Switch off with `showExampleJobs = false` in `jobs.ts` once real jobs exist |
| "Our founders have recruited for" strip under the Home hero: brand symbols in brand colors (TikTok, PayPal via Simple Icons) + names; placeholder tile for Sully.ai. Official logo files can replace them (`src/content/companyLogos.ts`) | Originally "no company logos"; changed 2026-10-11 at the user's request. Exact brand typography needs official logo files from each company's press kit | Real past employers from `founders.ts` → `experienceAt`. Framed as the founders' experience, never as Scalewrk clients |
| "Startups we've hired for" section is ON with placeholder boxes (Client 1–5) and a visible "Placeholder: client names coming soon" note | User wanted it live but marked as a placeholder. No invented names. The note disappears once every name is real |
| Every main page headline has its key phrase in the logo gradient (`text-gradient`) | Consistent brand look across pages. Privacy, 404 and job pages stay plain |
| Market: "across the US and Canada" everywhere (hero chip, footer, FAQ, Engineers, /meet, Google descriptions, structured data `areaServed`) | User asked to include Canada (2026-10-11). US startup language and USD stay the same. Phones show a shorter hero chip: "Seed to Series C+ · US and Canada" |
| Testimonials section on Home with 6 EXAMPLE quotes: placeholder names ("[Founder name]"), "Example" tags and an "Example testimonials: real ones coming soon" label. No numbers or specific claims | User asked for examples. Rule: never publish invented testimonials as real. Swap in approved quotes from /testimonial in `src/content/testimonials.ts` |
| Button icons: calendar in front of "Book a call"; arrow after links that take you somewhere (View all jobs, Apply, See the full process); paper plane on form submit buttons; paperclip inside the custom "Choose file" button; plain text for secondary buttons | Keeps the main action recognizable and avoids clutter |
| `/meet` is `noindex` and not in the sitemap | It's for event QR codes, not search |
| Structured data: `EmploymentAgency` (schema.org), area served US | Helps search engines understand the business |
| Contact email `info@scalewrk.ai` | User choice |
| Hero headline "Tech hiring for growing startups." (was "venture-backed") | User choice. Changed 2026-10-11 because some clients are funded by angels, grants or revenue, not VCs. "venture-backed" was replaced everywhere, including Google titles |

### SEO targets
"startup tech recruiter" (Home title/description), "technical recruiter for growing startups" (`/startups` title; originally "venture-backed", changed at the user's request), "AI engineer recruiting for startups" (`/roles` title/description). Titles and descriptions are set per page with `pageMetadata()` in `src/lib/metadata.ts`.

---

## 5. Forms

All forms post via `src/components/Form.tsx` to the endpoints in `src/content/site.ts → forms`. Until an endpoint is set, a form shows "This form isn't connected yet. Email us at info@scalewrk.ai instead."

**To connect (Formspree):** create three forms at formspree.io (Contact, Partners, Engineers), set each to email `info@scalewrk.ai`, and paste each URL (e.g. `https://formspree.io/f/abcdwxyz`) into `site.ts`.

**Resume upload:** the engineers form has a file field (PDF/Word, 10 MB max, checked in the browser) plus an optional resume link. **Formspree only accepts files on paid plans (Personal or higher).** Options:
- Upgrade the Engineers form's Formspree account (simplest), or
- Use a free service that emails attachments (e.g. FormSubmit). This needs testing first, and its endpoint goes in `forms.engineers`.
- To hide the upload field, set `resumeUpload: false` in `site.ts`; LinkedIn and the resume link still work.

Spam: hidden `_gotcha` honeypot field. Each form sends a `_subject` line so emails are easy to filter.

---

## 6. Status

### Done
- [x] Next.js + Tailwind scaffold, brand tokens, Geist font
- [x] SVG logo mark, favicon (`icon.svg`), Apple touch icon
- [x] Header (desktop nav + mobile menu), footer (LinkedIn, X, Instagram, Facebook placeholders), mobile sticky booking bar
- [x] Pages: Home, For Startups, Roles, Partners, For Engineers, About, Contact, /meet, Privacy, 404
- [x] Calendly inline embed component (shows a placeholder box until a link is set)
- [x] Contact, partner, and engineer forms (Formspree-ready)
- [x] SEO: per-page titles, descriptions, canonical URLs, sitemap.xml, robots.txt, JSON-LD
- [x] Social preview images for every page
- [x] vCard download on /meet (`public/scalewrk.vcf`)
- [x] Vercel Web Analytics
- [x] Checked on mobile (375px) and desktop; production build and lint pass
- [x] Founder headshots: large photos on About, small avatars in the Home founder strip
- [x] Live on Vercel: https://scalewrk.vercel.app
- [x] Pushed to GitHub: https://github.com/sajjan19/scalewrk (`main`)

### Still a placeholder / next steps
Tracked in **[TODO.md](TODO.md)**: links and accounts, founder info, pricing, decisions, legal, and after-launch checks.

Calendly and the three form endpoints use dummy `PLACEHOLDER` links. `isSet()` in `site.ts` detects these, so the site shows a friendly fallback (an amber booking box, or a "form not connected yet" message pointing to info@scalewrk.ai) instead of breaking.

---

## 7. Open questions
See the "Decisions" section of [TODO.md](TODO.md): resume uploads, partner referral incentive, and which promises in the copy to keep.

---

## 8. Change log
- **2026-12-23:** taste-skill review. Phone hero no longer fills the screen: badge, headline, line under it, buttons, then the terminal (no empty bands, main button right under the headline). "What we do" cards stack on phones (side by side from tablets up). Small-phone fixes: page-top headlines ease down to 28px at 320px, headline lines, logo and section headings are capped by screen width so very large text sizes don't push the page sideways, long words wrap (`overflow-wrap` on body), About facts wrap inside their columns. Kept the green `// labels` and seven sections on Home even though the skill flags them.
- **2026-12-22:** GSAP added (`src/components/Motion.tsx`). Home hero and every page top come in one piece after another on load (order set by `data-hero`), and the process steps come in card by card with the connecting lines drawing across when scrolled to. Both play once with one ease-out curve; people who turn off motion see everything straight away. The starting state is in globals.css under "GSAP motion". The terminal is unchanged (Mandeep prefers it as it is). Also with GSAP: For Startups FAQ answers slide open and closed (`FaqList.tsx`), the section name in the nav bar rolls when it changes (`RollText.tsx`), the Scalewrk column of the comparison table fills in row by row, the "Filled" ticks on Home draw themselves, and the company strip slows down on hover instead of stopping. The phone "Book a call" bar now waits until the page's own main button has scrolled off screen, so the same button never shows twice. Unslop polish the same day: no glow blob in the bottom banner, neutral card shadows, solid footer icon hover, no periods on short headings except the slogan.
- **2026-12-17:** Blue main colour with green second colour (after trying black and white, green, cyan, terminal green, indigo and cyan, and single blue). Green terminal prompt, green "// code comment" section labels, solid blue headline words (no text gradients), green hero glow, line under the main page titles removed (Startups, Candidates, Roles, About, Jobs).
- **2026-12-17:** Cascadia layout kept, teal swapped back to scalewrk purple and blue; the S is a purple-to-blue gradient again.
- **2026-12-17:** Cascadia theme live (dark, electric teal, terminal hero; bridge, stars and purple removed). Logo wordmark now "scalewrk.ai". TikTok logo wordmark made white for the dark background.
- **2026-10-10:** Initial build: all pages, components, SEO, social images, forms, and notes. Pushed to GitHub.
- **2026-10-10:** Dummy `PLACEHOLDER` links for Calendly and forms (with `isSet()` fallback); added TODO.md reminders list.
- **2026-10-10:** Added founder headshots in `public/founders/`; larger photo layout on About; avatars on Home.
- **2026-10-10:** Mandeep's photo re-cropped wider at full resolution (1500×1125) and shown in color; black-and-white filter removed.
- **2026-10-10:** Deployed to Vercel (scalewrk.vercel.app). Site URL now follows the Vercel production domain.
- **2026-10-10:** Rewrote Home "Why Scalewrk" around three differentiators, each contrasted with big agencies.
- **2026-10-10:** Added Instagram and Facebook (placeholder links) to the footer Follow section.
- **2026-10-10:** Punit's location set to Vancouver.
- **2026-10-10:** Footer social links now have icons (`src/components/SocialIcons.tsx`). Placeholder phone `(555) 555-0123` added to footer and Contact page (kept out of the vCard and structured data so a fake number isn't saved or indexed).
- **2026-10-10:** All footer links (company, contact, privacy, email, phone, social) turn logo blue (`#0D6EFD`) on hover. (Later changed to the gradient, see below.) Mail and phone icons added to footer and Contact page.
- **2026-10-10:** Widened section headings (max-w-4xl) and intro text (max-w-3xl) so headings fit on one line on desktop. Set in `SectionHeading` / `PageHero` in `src/components/ui.tsx`.
- **2026-10-10:** Every "Book a call" button uses the logo gradient (`.btn-brand` in `globals.css`, `variant="brand"` on `Button`). Other buttons stay ink.
- **2026-10-10:** Site-wide rewrite in simpler English, no comma before "and". Added icons and visuals: stage cards with typical hires, step timelines (Home, Partners), icon role cards, check/cross comparison (Startups), icon lists (Partners, Engineers, About, /meet). Nav hover and active-page styles.
- **2026-10-10:** New photo for Mandeep (`public/founders/mandeep-sajjan.jpg`, 1280×960, color). Tip: when replacing a photo, use a new filename so browsers and Vercel don't show the old cached one.
- **2026-10-10:** Contact form shows "Open to relocating?" when the visitor picks Engineer (`ContactReason.tsx`).
- **2026-10-10:** Job board: `src/content/jobs.ts`, `JobList.tsx` (Role, Location and Work style dropdowns, job count, clear filters, "no matches" message; remote jobs count for every location), `/jobs/[slug]` pages, Apply → engineers form with the job prefilled (`AppliedJob.tsx`). Mobile bottom bar says "Apply for this role" on job pages. Founders' location now "Vancouver, Canada".
- **2026-10-10:** Jobs moved to their own page `/jobs`, added to the menu after For Engineers (menu also highlights Jobs on job detail pages). Added an example Engineering Manager listing. AI/ML icon changed to Sparkles. Tip: if the local preview shows a "Hydration failed" error after edits, restart it; running `npm run build` while it's running makes it stale.
- **2026-10-11:** Process cards (`ProcessCards.tsx`) shared by Home "How it works" (4 per row) and For Startups "How a search works" (3 per row): step number badge on the icon, title beside it, bullets, gradient lines joining cards in the same row (user preferred lines over arrows). For Startups' last step "Stay with you" is tinted with an "Ongoing" tag.
- **2026-10-11:** Testimonials are a carousel (`TestimonialCarousel.tsx`): swipe/scroll, arrows, dots; 1 card on phones, 2 on tablets, 3 on desktop.
- **2026-10-11:** Testimonials: `/testimonial` form page, Home testimonials section (`Testimonials.tsx`, `testimonials.ts`) with labeled examples, footer link.
- **2026-10-11:** Removed all "within one business day" promises (contact and partner thank-you messages, partner referral steps). Now "soon" / "We follow up quickly".
- **2026-10-11:** Partners: "Why refer Scalewrk" is its own section with 6 bullet-point cards (engineering experts, no cost up front, makes you look good, founder-led, good for engineers too, every stage US and Canada). Section backgrounds re-alternated.
- **2026-10-11:** About page: quick facts strip (`site.founded`, `site.basedIn` in `site.ts`; `foundingDate` in structured data), "Book a call with Punit/Mandeep" buttons (per-founder `calendlyUrl` in `founders.ts`, falls back to the shared calendar), "Outside of work" tags (Punit: fitness, Ducky the dog, movies, music festivals, travel, foodie; Mandeep: fitness, Muay Thai, soccer, hiking, photography, sunsets, music festivals, travel, foodie). Custom Muay Thai kick pictogram and soccer ball icons in `src/components/icons.tsx` (drawn from scratch). Tags lift and get a purple outline on hover.
- **2026-10-11:** Mandeep's bio: Apple 2018–2025 (sales, Genius Bar, Apple Business team) and IT consulting for small businesses; "Previously at: Apple" on the About card (`previouslyAt` in `founders.ts`). Apple is NOT on the Home "recruited for" strip, because Mandeep worked there rather than recruiting for it. About "How we work" cards use bullet points.
- **2026-10-11:** Punit's bio and experience filled in: TikTok, PayPal, Sully.ai; background across engineering, sales and go-to-market hiring. Title kept as Co-founder.
- **2026-10-11:** Partners form: choosing "Other" shows a required "What do you do?" box (`PartnerType.tsx`, sent as `partner_type_other`). Home headline gradient now covers "growing startups".
- **2026-10-11:** Contact form: the Message hint changes with "I'm reaching out as a" (founder, investor, engineer or other), set in `ContactReason.tsx`.
- **2026-10-11:** Contact form: choosing "Something else" shows a required "Tell us who you are" box (sent as `reason_other`).
- **2026-10-11:** Added 11 role types (ML researchers, data scientists, QA, embedded, hardware, robotics, game, blockchain, network, solutions/sales engineers, DevRel): 20 total. Home shows the 9 `featured` ones plus "See all 20 roles".
- **2026-10-11:** Engineers form: choosing "Other" as primary role shows a required "What's your role?" box (`PrimaryRole.tsx`, sent as `role_other`).
- **2026-10-11:** Home: "Latest jobs" section with the 3 newest listings (jobs now have a `posted` date; newest first everywhere). Shared `JobCard.tsx`. Home section backgrounds re-alternated. Home "How it works" bullets now use the same wording as the For Startups process.
- **2026-10-11:** Job cards and job pages show a company logo on the left (`CompanyLogo.tsx`). Placeholder tile with the company's letter until `companyLogo` is set in `jobs.ts`.
- **2026-10-10:** Home: founders' experience strip (TikTok + placeholders) and a hidden "Startups we've hired for" section (`Credibility.tsx`, `clients.ts`).
- **2026-10-10:** Roles page jump bar is now `RoleJumpBar.tsx`: purple chips, faded edges and arrows when there's more to scroll, and the chip for the role on screen is highlighted. Nav order changed to For Startups, For Engineers, Roles, Partners, About.
- **2026-10-10:** Footer link hover changed from solid blue to the logo gradient (text and icons): `.link-gradient` in `globals.css`, with `#brand-gradient` defined in `Footer.tsx`.
- **2026-10-11:** Roles cards: top 3 titles, key skills tags, "Hire for [role name]" + "See open jobs for [role name]" buttons, open jobs count (real jobs only). Jobs page reads `?role=` to preselect the Role filter.
- **2026-10-11:** Bottom CTA band default copy: "Ready to grow your team?" / "Tell us what you're building and we'll help you find the engineers to build it."
- **2026-10-11:** About page CTA band body: "Talk with a Scalewrk co-founder."
- **2026-10-11:** For Startups comparison section eyebrow changed from "Why a specialist" to "Why Scalewrk".
- **2026-10-11:** Added the New York city page `/tech-recruiter-new-york` (in sitemap, footer link, own OG image). Jobs page now also reads `?location=` to preselect the Location filter. Only add more city pages where Scalewrk really works, with copy specific to that city.
- **2026-10-11:** New York page hero is a full-width photo with white text on top (`public/places/new-york.jpg`, aerial view of Manhattan and Central Park by Jermaine Ee on Unsplash (third photo, chosen by the user; earlier ones were by Luca Bravo and Michael Discenza), Unsplash License; credit link in the corner). A dark layer keeps text readable (even on phones, darker on the left on bigger screens). `.text-gradient-light` is a lighter gradient for text on dark photos. The earlier skyline drawing was removed.
- **2026-10-12:** Titles: Punit Singh is "Co-founder and CEO"; Mandeep Sajjan is "Co-founder" (for now). Briefly changed to Founder and CEO / Sales and Technical Recruiter with all co-founder wording removed, then reverted at the user's request. Final titles are still to be decided (see TODO.md). If Mandeep stops being a co-founder, commit 9c9151f shows every spot that needs new wording.
- **2026-10-12:** Home: the "Our founders have recruited for" logos now scroll right to left in a loop (60s per loop; slowed down and reversed at the user's request) (`.marquee` in globals.css; pauses on hover, still for reduced motion; screen readers get a plain list). New "What we do" section right under the hero (above the logo strip): three cards (For startups / For engineers / For partners) with bullets, each linking to its page.
- **2026-10-12:** Home order is now hero → What we do → logo strip → clients. The logo strip lost its "Our founders have recruited for" label on the left (user's request) and now has a small caption under the logos: "Where our team has recruited", so the past employers don't read as clients.
- **2026-10-12:** Added `/mission` (Mission and vision page; in sitemap, own OG image, footer link, button in the About hero). Logo strip caption: "Where our team has recruited".
- **2026-10-12:** Top menu: "About" now has a dropdown (desktop, opens on hover or keyboard focus) with "Our Team" and "Mission & Vision"; on phones Mission & Vision shows as a sub-link under About. Set in `nav` in `src/content/site.ts` (`children`). Page renamed "Mission & Vision" everywhere.
- **2026-10-12:** "About" in the top menu no longer links to a page: clicking or tapping it opens the dropdown (Our Team, Mission & Vision), so it works on touchscreens. It still opens on hover with a mouse and closes on outside click or Escape. On phones, About is a small label with both links under it.
- **2026-10-12:** Arrows: on hover, the arrow in a link or button nudges 3px right (`.arrow` in globals.css; the `Arrow` icon has the class). Text links with arrows (`.nudge`) slide right as a whole, text and arrow together (back links use `.nudge-back` and slide left); all "→" characters in links became the `Arrow` icon.
- **2026-10-12:** Buttons with an arrow (`.btn:has(.arrow)`) also slide right as a whole on hover instead of lifting; buttons without an arrow still lift. Cards with arrows are unchanged.
- **2026-10-12:** Mandeep's bio says "technical support" instead of "Genius Bar".
- **2026-10-12:** Mandeep's bio first line reworded: "Mandeep worked at Apple from 2018 to 2025 in sales, technical support and with the Apple Business team. Mandeep also helps small businesses grow through IT consulting."
- **2026-10-12:** Mandeep's bio second line: "Mandeep has spent years helping all kinds of people with their technology, from everyday users to business owners. That helps Mandeep understand what founders need and match engineers with startups where they can thrive."
- **2026-10-12:** Home: new "Founder-led" block right after "What we do" (audit item 4): Punit's track record, both founders with photo/name/title, "Meet the team" button and the scrolling logos with the "Where our team has recruited" caption inside it. The old founder block near the bottom was removed (merged). `FounderExperienceStrip` became `LogoMarquee` in `Credibility.tsx`.
- **2026-10-12:** Audit items 5 and 8.
  - Home is shorter: Hero → What we do → Founder-led (with logos) → Clients (when real) → How it works → Why Scalewrk → Roles → Latest jobs → Testimonials → CTA band. Removed the "Who we work with" stages section and the duplicate Partners/Engineers cards at the bottom.
  - Top menu grouped by audience: For Startups ▾ (How we work, Roles we hire, Pricing), For Engineers ▾ (How we work, Open jobs; "Share your profile" was removed because it's the same page as How we work), Partners, About ▾ (Our Team, Mission & Vision), Book a call. Set in `nav` in `site.ts`. The footer has its own full list (`footerLinks` in `Footer.tsx`).
- **2026-10-12:** Engineers split into two pages:
  - `/engineers` ("How we work"): hero with Share your profile + See open jobs, a 4-step "From profile to offer" process, "What you can count on" cards (+ jobs shortcut), and an engineer CTA band.
  - `/share-profile`: just the profile form, with "what happens next" notes. `?job=slug` still shows "Applying for…".
  - Every old `/engineers#apply` link now points to `/share-profile`. Menu: For Engineers ▾ (How we work, Open jobs, Share your profile). Footer and sitemap include it. Phone bar: "Share your profile" on /engineers and /jobs; hidden on /share-profile.
  - `CtaBand` takes an optional `action` ({href, label}) for a non-booking button.
- **2026-10-12:** Undid audit item 4 at the user's request: the "Founder-led" block is gone. The logo strip (`FounderExperienceStrip`, with the "Where our team has recruited" caption) is back right after "What we do", and the "Run by the founders" block is back near the bottom (after Testimonials, before the CTA band). Home order: Hero → What we do → logo strip → Clients → How it works → Why Scalewrk → Roles → Latest jobs → Testimonials → Founders → CTA band.
- **2026-10-12:** "Where our team has recruited" moved above the scrolling logos (slightly bigger, as a label).
- **2026-10-12:** Home: the "Run by the founders" card moved up to right after "Why Scalewrk" (no top padding, so it sits under those cards). Order: Hero → What we do → logo strip → Clients → How it works → Why Scalewrk → Founders → Roles → Latest jobs → Testimonials → CTA band.
- **2026-10-12:** The founder card is now part of the "Why Scalewrk" section: a compact row under "No hire, no fee" (photos, "Run by the founders", Punit's line, Meet the founders), same card style as the rest of that section.
- **2026-10-12:** Founders now have their own Home section (same heading style as Roles): "Our founders" / "Who you'll work with" / Punit's line as the intro, "Meet the founders →" on the right, and two cards (photo, name, title, "Recruited for…" or "Previously at…"). It sits after "Why Scalewrk". The compact row inside Why Scalewrk was removed. Section colors re-alternated: Founders grey, Roles white, Latest jobs grey, Testimonials white.
- **2026-10-12:** Home founder cards are clickable: each opens that person's card on the About page (`/about#punit-singh`, `/about#mandeep-sajjan`; `founderId()` in founders.ts).
- **2026-10-12:** TikTok in the logo strip now uses the official logo image the user provided (`public/logos/tiktok.png`).
- **2026-10-12:** PayPal in the logo strip now uses the official full-color logo (`public/logos/paypal.svg`, downloaded from Wikimedia Commons with the user's OK).
- **2026-10-12:** The scrolling logos now run the full width of the screen (outside the page container); the label stays centered above them.
- **2026-10-12:** Sully.ai in the logo strip uses the blue sully.ai logo the user provided (`public/logos/sully.png`, trimmed). Their current site uses a newer black "Sully" wordmark; the user chose the older blue one. All three strip logos are now real logo files.
- **2026-10-12:** TikTok and PayPal logos replaced with the SVG files the user saved (`public/logos/tiktok.svg`, `public/logos/paypal.svg`); the old TikTok PNG was removed.
- **2026-10-12:** Home "Why Scalewrk" heading: "Recruiting that knows engineering" / "Engineers only. Startups only. Every search run by a founder."
- **2026-10-12:** Final team titles: Punit Singh "Founder & Principal Recruiter", Mandeep Sajjan "Founding Recruiter" (not a co-founder). All "co-founder" wording updated:
  - Home: "The same people on every search", "Every search run by Punit or Mandeep.", "Our founder Punit Singh…", team section eyebrow "Our team" and link "Meet the team".
  - Startups comparison "Who runs your search": "Punit or Mandeep, start to finish"; Contact "a call with the Scalewrk team"; About eyebrow "Our team", meta description names Punit as founder, CTA "Talk with the Scalewrk team."; Partners "talk to Punit or Mandeep directly"; New York "Punit or Mandeep runs it" / "Our team is based in Vancouver."
  - JSON-LD founder: Punit only.
- **2026-10-12:** About founder cards: title on its own line in purple; location below it as a small grey pill with a pin icon.
- **2026-10-12:** About founder cards: location is plain text with a pin icon (no grey pill).
- **2026-10-12:** For Startups comparison table label is now "How we compare" (anchor `#compare`). Home "Why Scalewrk" ends with a "See how we compare →" link to it, so the two sections don't repeat each other.
- **2026-10-12:** Comparison intro changed to "What you get with each way to hire engineers." (avoids repeating "compare").
- **2026-10-12:** Comparison intro is now "Your three hiring options at a glance."
- **2026-10-12:** Comparison table has vertical lines between the columns (In-house only, Big agency, Scalewrk).
- **2026-10-12:** Phone menu: while it is open the page behind can't scroll; the menu itself scrolls (fills the screen under the header). The phone "Book a call" bar hides while the menu is open.
- **2026-10-14:** Dropped the Partners audience for now (user's decision: stick to For Startups and For Engineers). Removed `/partners` (page, share image, `PartnerType.tsx`, `forms.partners`), the menu/footer/sitemap links, the Home "For partners" card (What we do is now 2 cards), the /meet partner card (its engineer card now goes to /share-profile), the 2 example partner testimonials and the "Partner" testimonial type. Contact now says "Know a founder who's hiring? Introduce us at info@scalewrk.ai." Restore from commit 2bd2c24 if needed (see TODO "Future").
- **2026-10-14:** Audience colors: startups are blue, engineers are purple. `.theme-startup` / `.theme-engineer` (globals.css) switch the brand colors, gradient text and gradient buttons inside them.
  - Blue: /startups, /roles, /tech-recruiter-new-york, Home How it works, Why Scalewrk, Roles and the startup "What we do" card, the For Startups menu group.
  - Purple: /engineers, /share-profile, /jobs, job pages, Home Latest jobs, the engineer "What we do" card, the hero "Engineer? Find your next startup" link, the For Engineers menu group, the phone bar's engineer actions, and the engineer bits on Roles and New York.
  - Neutral (logo colors): header, footer, Home hero, founders, testimonials, About, Mission, Contact.
- **2026-10-14:** Clients section renamed "Recent placements" and now real: Equall (Founding Engineer). Cards show the company and the role filled (`role` in clients.ts). Placeholder Client 1–5 removed.
- **2026-10-14:** Paraform added to the "Where our team has recruited" strip via `alsoRecruitedFor` in companyLogos.ts (team-level, not in a founder bio). No logo yet, so it shows as text; companies without a logo no longer get the dashed placeholder tile.
- **2026-10-14:** Paraform logo added to the strip (`public/logos/paraform.png`, from the user, trimmed).
- **2026-10-14:** Equall logo (square icon, `public/clients/equall.png`) shows next to "Equall / Founding Engineer" in Recent placements. Client cards are now a row: icon, then name and role.
- **2026-10-14:** Recent placements cards link to the company's website in a new tab (`url` in clients.ts). Equall → https://equall.com/.
- **2026-10-14:** Recent placements cards show tags under the role: stage, industry, location (`stage`/`industry`/`location` in clients.ts). Equall: Seed · Legal AI / LegalTech · [Location] (placeholder until confirmed).
- **2026-10-14:** Equall location tag: "On-site, New York".
- **2026-10-14:** Recent placements card redesigned: logo + name + website domain with an ↗ icon; a tinted "Role filled" box; stage, industry and location as icon facts (rocket, scales, pin).
- **2026-10-14:** Recent placements: only the company row (logo, name, domain, ↗) links to their website; the rest of the card is not clickable.
- **2026-10-14:** Placement fact icons are fixed per kind of fact (rocket = stage, building = industry, pin = location), so they never change with the value. The legal scales icon was replaced with a generic building.
- **2026-10-14:** Contact "what to bring" cards are bullet lists (5 points each): startups card blue, engineers card purple.
- **2026-10-14:** Home: every "see more" link now sits top right next to its section heading (See the full process, See how we compare, Meet the team, See all roles, View all jobs). On phones they sit under the heading.
- **2026-10-14 (branch `preview/tech-and-sales`, not on main):** Preview of "Option A: tech and go-to-market". Adds 6 sales & GTM roles (`group: "gtm"` in roles.ts: Account Executives, SDRs, Customer Success, RevOps, Growth & Marketing, Sales Leaders; AE, SDR and Sales Leaders featured on Home). Roles page groups roles under "Engineering" and "Sales & go-to-market". "For Engineers" became "For Candidates" (menu, footer, page labels). Copy updated from "engineers only" to "tech and sales" across Home, Startups, About, Mission, Contact, New York, Meet, Privacy, CTA band and SEO text. Contact form option "Candidate (engineering or sales)". 2 example sales jobs (Founding AE, Founding SDR). URLs unchanged (/engineers still the candidates page).
- **2026-10-14:** Share your profile form: removed the "Or link to your resume" field.
- **2026-10-14:** Roles page cut down: compact cards, 2 per row on desktop, showing the name, one-line summary, key skills, "Hire for [role]" and a "See open jobs" / "Share your profile" link. Common titles and "what we look for" are no longer shown (still in roles.ts).
- **2026-10-14:** Share your profile: "Primary role" dropdown replaced with a text box, "What role are you looking for?" (sent as `role`), with role names suggested as you type (`suggestions` on `Field`).
- **2026-10-14 (preview branch):** Home hero card: "Platform Engineer" row replaced with "Founding Account Executive" (Offer out), so the card shows a sales role.
- **2026-10-14:** All pricing removed from the site (user's decision: pricing is discussed on the call). Removed the For Startups Pricing section and its menu link, "No hire, no fee" bars (Home, New York), "You only pay when you hire" (Home hero, /meet, meta descriptions), the "Pay only when you hire" comparison row and the About "Pricing" fact. The "What does it cost?" FAQs now say: "It depends on the role. Book a call and we'll walk you through pricing and answer any other questions."
- **2026-10-14:** The tech and sales version (branch `preview/tech-and-sales`) was merged into main and is now the live site: engineering plus sales & GTM roles, "For Candidates" menu, tech-and-sales copy.
- **2026-10-14:** Jobs hidden for now (no real jobs yet). `showExampleJobs = false` and a new `hasOpenJobs` flag in jobs.ts. While it's false: no "Open jobs" in the menu, no Jobs footer link, /jobs out of the sitemap and noindexed, no Home "Latest jobs", no Roles "Looking for a job?" strip, no "See open jobs" button or jobs tile on For Candidates, no New York jobs section or button; Roles cards show "Share your profile". Adding a real job (`example: false`) brings all of it back in the same design.
- **2026-10-14:** Home headline: "From first hire to **full scale**." with "We help growing startups hire engineers and sales teams at every stage." Also the site tagline and the Home share image. Both "first hire" and "full scale" use the gradient.
- **2026-10-14:** For Startups hero intro: "From your first engineer to your first sales team, we run the search so you can run the company."
- **2026-10-14:** Contact "what to bring" cards now have a small label on top: "For startups" (blue) and "For candidates" (purple, person icon instead of code icon).
- **2026-10-14:** Every `</>` (Code2) icon swapped for a person icon (UserRound): Home "What we do" candidates card, About "Focus" fact, Meet page. Audience labels capitalized to match the menu: "For Startups" / "For Candidates".
- **2026-10-14:** Contact card intros: "What helps us get started:" (startups) and "What helps us find your fit:" (candidates).
- **2026-10-14:** Audience icons are consistent: startups = rocket, candidates = person (Home "What we do" and Contact cards).
- **2026-10-14:** Contact "what to bring" cards now use the same design as the Home "What we do" cards: big icon on top, label, title, then check-mark bullets.
- **2026-10-14:** Roles page turned off for now (team is small): `showRolesPage = false` in roles.ts. /roles shows "not found" and is noindexed; no Roles links in the menu, footer or sitemap; the Home hero's second button is now "How we work" (/startups). Home and New York still show the 12 featured roles as plain tiles (`RoleTiles.tsx`) so visitors see what kinds of roles we hire. Flip the flag to bring the page and all its links back.
- **2026-10-14:** "Roles we hire" section hidden on Home and New York too (`showRolePreview = false` in roles.ts). Section backgrounds after it adjust so grey and white still alternate. Flip the flag to bring it back.
- **2026-10-14:** Home "What we do" ends with a short "Roles we often hire:" tag row (8 roles, not clickable). Edit the list in `quickRoles` in roles.ts.
- **2026-10-14:** Home hero candidate link: "Looking for a job? See how we help candidates →" (to /engineers).
- **2026-10-14:** Process cards (Home How it works, For Startups, For Candidates) now match the other cards: soft tinted icon badge on top (with the step number), title below in the same size as the Why Scalewrk cards. Connecting lines moved to the icon's new center.
- **2026-10-14:** Process cards: title now sits beside the soft icon badge (not under it).
- **2026-10-14:** Every icon card now puts the title beside the icon (same as the process cards): Home What we do and Why Scalewrk, Contact cards, New York How we help, About How we work, Mission & Vision (mission/vision labels and the 4 beliefs).
- **2026-10-14:** Home headline: "Built to **Scale**. Powered by **Talent**." (gradient on Scale and Talent) with "AI-powered sourcing. Human expertise. Exceptional talent, delivered faster." Also the site tagline and Home share image.
- **2026-10-14:** Home headline shows one sentence per line ("Built to Scale." / "Powered by Talent."), never wrapping on tablet and desktop; desktop size is now text-6xl so "Powered by Talent." fits beside the hero card.
- **2026-10-14:** "Roles we often hire" tag row hidden (`showQuickRoles = false` in roles.ts).
- **2026-10-14:** Home hero buttons: "Book a call" (startups) and "Find your next role →" (candidates, to /engineers). Removed the small "Looking for a job?" line.
- **2026-10-14:** Home hero "progress tracker" card ("We track every role from plan to offer") hidden for now (`showHeroTracker = false` in page.tsx); the hero text now takes the full width.
- **2026-10-14:** New Home hero card in place of the tracker: "How we find your next hire" with 3 steps (AI-powered sourcing, Human expertise, Exceptional talent) and both founder photos with "Every search run by Punit or Mandeep." (`heroSteps` in page.tsx).
- **2026-10-14:** Home hero illustration (`HeroNetwork.tsx`) in place of the tracker card: the Scalewrk logo in the middle linked by flowing gradient lines to startups (blue rockets) and candidates (purple people) in a ring. Decorative only; motion is off for reduced-motion users.
- **2026-10-14:** Hero illustration now in an "AI network" style (dark panel, faint grid, turning rings, glowing lines, light pulses, glass pills with role names and funding stages). Candidate lines are brighter purple with dashes and pulses flowing out from the S, so the S-to-candidate connection stands out; startup pulses flow into the S.
- **2026-10-14:** Hero illustration back to the light style (no dark panel), keeping the role/stage pills and the strong S-to-candidate connection. Background dots are now small four-point stars that twinkle, alternating purple and blue; candidate pulses are purple (out from the S), startup pulses blue (into the S).
- **2026-10-14:** Hero illustration: spots at different distances with small angle nudges (lines of different lengths), a tilted oval orbit instead of a circle, and the stars back to tiny dots in a few sizes (still twinkling purple/blue).
- **2026-10-14:** Hero illustration has an Apple TV-style hover: it tilts in 3D toward the mouse and its layers shift by different amounts (glow, lines, pills, the S). Off for reduced motion; no effect on touch screens.
- **2026-10-14:** Hero illustration: removed the white rounded tile behind the S; the S logo floats on its own with a soft glow, and lines/pulses start a little away from the middle (`GAP`) so they don't run under it.
- **2026-10-14:** Hero illustration: a soft white circle behind the S that fades into the background, so the S blends in.
- **2026-10-14:** Hero illustration: macOS Dock-style magnify. Pills and the S grow as the mouse gets close (closest grows most, up to 45%, reach 140px), easing back on leave. Works with the tilt; off for reduced motion.
- **2026-10-14:** Hero illustration: gentler magnify (up to 18%). Pills now: Full-Stack Engineer (top), AI Engineer, Founding AE, SDR; stages Seed, Series A, Series B, Series E.
- **2026-10-15:** Menu: a group with only one page shows as a plain link. "For Startups" (only How we work while Roles is hidden) is now a direct link to /startups, still blue. It turns back into a dropdown automatically when the Roles page comes back.
- **2026-10-15:** Mobile polish for the Home page: sections use less vertical space on phones (py-12, all pages), the hero headline scales with screen width so "Built to Scale." and "Powered by Talent." each stay on one line, tighter hero spacing, a slightly smaller illustration, and tighter card padding on phones.
- **2026-10-15:** On phones, the numbered process cards (Home, For Startups, For Candidates) and the Home "Why Scalewrk" cards are swipeable rows (about 80% wide so the next card peeks in) instead of a tall stack. Desktop is unchanged.
- **2026-10-15:** Home hero buttons sit side by side on phones too (sharing the width); the candidate button reads "Find a role" on phones and "Find your next role" on bigger screens.


- Home hero: the network illustration is hidden on phones (below 640px). The pills crowded at that size and the tilt and magnify need a mouse. Tablets and desktop still show it.

- Home "Why Scalewrk": first card now reads "We only hire engineers and salespeople, the people who build and sell your product." (removed the AI and machine learning line).
- Home "Why Scalewrk": third card now reads "We get to know you and your team, then stay with you as you grow." (no longer says "in person").
- Home "Why Scalewrk": each card is now 2 check bullets (CheckList) instead of a sentence. Dropped "Every new hire gets faster" (speed claim).
- Why Scalewrk first card, second bullet: "We know these roles inside and out".
- Why Scalewrk middle card footnote shortened to "Big agencies often pass you to a junior." so all three fit on one line.
- Why Scalewrk third card bullets: "We get to know you, your team and how you work" / "We stay with you as you grow, hire after hire".
- Why Scalewrk third card bullets changed to "We build a real relationship with your team" / "We grow with you from first hire to full team".
- Hero network: removed the grey dashed orbit behind the pills.
- Hero network: "Series B" pill changed to "Series C".
- Hero network roles: Full-Stack Engineer (top), AI Engineer (right), Founding Engineer (bottom), Head of Sales (left). Replaced SDR and Founding AE.
- Mission page: mission and vision cards restyled to match the site (rounded-2xl, ring, dark title, normal body text instead of big bold text). "What we believe" uses CheckList bullets like the rest of the site.
- Mission wording: "Help growing startups hire great engineers and salespeople. Help those people find the startup where they can do their best work." (also the page description and the New York page line).
- Mission page card titles: "Mission" and "Vision".
- Why Scalewrk card titles shortened to fit one line on desktop: "Tech and sales only", "Hands-on from day one", "Here for the long run".
- Nav: For Startups is a dropdown again (How we work, Book a call), mirroring For Candidates (How we work, Share your profile).
- Nav: For Startups and For Candidates are both plain links (no dropdowns). Share your profile is reached from the For Candidates page.
- Nav: "Contact" added to the desktop menu (after About). It is now part of navItems in site.ts, so the phone menu uses the same entry.
- Split Contact in two: `/book-a-call` has the headline, what-to-bring cards and the calendar; `/contact` is just "Get in touch" (email, phone, form). All "Book a call" buttons point to `/book-a-call`.
- Merged Mission & Vision into the About page (section `#mission` after the quick facts, before the team). `/mission` redirects there (next.config.ts). About is a plain menu link now; footer "Mission & Vision" links to `/about#mission`. The old "What we believe" cards were dropped since they repeated About's "What founders can count on" (which now uses CheckList bullets).
- Home on phones: role/stage pills scroll by under the hero buttons (HeroPillsMarquee); "Where our team has recruited" strip moved right under the hero (desktop keeps it after What we do); What we do cards show 2 bullets; team rows are smaller (56px photo, no "Recruited for" line); swipe rows (How it works, Why Scalewrk) have dots underneath (ScrollDots, also on For Startups and For Candidates process cards).
- Home: "Where our team has recruited" strip now sits right under the hero on every screen. Removed the hero pills row (phones) and the 2-bullet What we do cards. Team rows are compact on every screen (56px photo, name and title only).
- About: sections alternate white and grey (facts grey, Mission & Vision white, team grey with white cards, How we work white).
- Scroll animation: inside every <Section> (all pages), headings and cards fade and slide up as they scroll into view and reverse when scrolling back up. Pure CSS scroll-driven animation (`.reveal-group` in globals.css, added by Section in ui.tsx). Off for people who turn off motion; browsers without support just show everything. Heroes, the logo strip and the CTA band do not animate.
- Scroll animation made faster: finishes within the first 40% of an item entering the screen (was 90%), 20px slide (was 28px).
- Scroll animation set in between: finishes within 65% of an item entering the screen, 24px slide.
- Phone menu redesigned like apple.com: fills the screen below the header, big bold links (28px) that drop in one after another, two-line icon that turns into an X, Escape closes it. Header blur is off while it is open (blur would trap the fixed menu inside the header).
- Phone menu: three-line icon (middle line fades, the others form an X); links spread evenly down the screen with Book a call at the bottom.
- Phone menu closing animation: links fade up, then the sheet folds back into the header (about 0.3s). Plays for the X button and Escape; tapping a link closes right away since the page changes.
- Scroll animation is now Apple-style (replaces the scroll-linked CSS version): `ScrollReveal.tsx` (in the layout) watches every block and card inside a <Section>; when one comes on screen it fades in and glides up 48px over about 1s, cards in a row one after another (90ms apart). Plays again when you scroll back above it and down again. Off for reduced motion; nothing is hidden without JavaScript.
- Scroll animation fix: cards inside a sideways-swiping row (phones) fade in together with the row and do not rise (the row was cutting off their tops), and swiping no longer hides and replays them.
- Scroll animation a little faster: 0.7s (was 1s), cards 70ms apart (was 90ms).
- Testimonial page: removed the heart icon above the heading.
- Cards on white sections are now light grey (mist); on grey sections they stay white. Done in one CSS rule (`.tone-white` in globals.css, class added by <Section> and the Recent placements strip), so new cards follow it automatically.
- Logo strip redesigned: small uppercase label "Where our team has recruited" on the left with a divider line, logos scrolling beside it (phones: label centered above). Tighter padding.
- Recent placements: same layout as the logo strip (small uppercase label on the left with a divider, card beside it; phones: label centered above).
- Logo strip and Recent placements: back to labels centered above (logos full width, card centered), both in the small uppercase style. Side-divider layout removed.
- Mandeep "Outside of work": added Brazilian Jiu-Jitsu (custom belt icon `JiuJitsuBelt` in icons.tsx), after Muay Thai.
- Mandeep interests: Brazilian Jiu-Jitsu now uses the Muay Thai fighter icon (belt icon removed); added "Vibe coding" (code icon).
- Recent placements card redesigned: logo, name with small arrow and domain on the left, "Placed" tag on the right; divider; "Role filled" label with the role as a big headline; stage, industry and location as small chips. Removed the purple role box.
- Mandeep bio: "helps small businesses in Canada and the US grow through IT consulting".
- Hero network: replaced the Dock-style magnify with an Apple TV-style focus on each pill and the S. The one under the mouse grows 15%, tilts toward the pointer, lifts with a deeper shadow and gets a soft brand-tinted shine that follows the mouse; it springs back when the mouse leaves (.net-focus / .net-glare in globals.css). The S layer lets the mouse through so pills under it can be hovered. The whole scene still tilts a little.
- Hero network: removed the whole-scene tilt and layer parallax. Only the per-item Apple TV focus remains.
- Hero pill shine made stronger (38% brand tint under the mouse, fading out).
- Hero network: back to the earlier animation (whole-scene Apple TV tilt with layer parallax + Dock-style magnify). The per-pill focus and shine were removed.
- Recent placements card: removed the "Placed" tag.
- Secondary buttons are now outlined and see-through (2px border, dark text; border darkens and a faint fill on hover) instead of solid black. Used for "Find your next role" (Home), "View all jobs" (For Candidates) and "Share your profile" (New York).
- Secondary button outline is now solid black.
- Secondary (outline) buttons: on hover the black outline turns into the purple-to-blue gradient (.btn-outline in globals.css).
- Buttons with an arrow now lift on hover like every other button (they used to slide right); the arrow inside still nudges right.
- Outline buttons: gradient hover removed; on hover they now fill black with white text.
- Apple TV remote-style buttons site-wide: every `.btn` (all Button components, header and phone-menu Book a call, /meet, form submit buttons, JobList) tilts toward the mouse, grows 6% and gets a soft white shine that follows the pointer; springs back on leave. TvButtons.tsx (in the layout) + .btn / .tv-on in globals.css. Mouse only; off for reduced motion.
- Hero network is back on phones (max 340px wide under the buttons). Pills use 10px text below 360px wide, and Series A / Founding Engineer were spread apart a little so nothing overlaps down to 320px.
- Recent placements card lifts on hover like the other cards (lift + brand border).
- Home hero: star trail that follows the mouse (inspired by lookdeep.health, our own code): HeroStarTrail.tsx draws a hidden grid of tiny dots on a canvas behind the hero; dots near the mouse light up purple to blue with a soft tail behind the pointer and faint rings while moving; fades out when the mouse leaves. Mouse only, off for reduced motion, idle when nothing moves.
- Hero illustration: removed its hover tilt and Dock magnify (and their CSS).
- Star trail: fewer stars (28px spacing, smaller glow, shorter tail, fewer and fainter rings).
- Star trail removed; hero illustration back to its tilt and Dock magnify hover.
- New city pages: `/tech-recruiter-san-francisco` (same Pacific time zone angle) and `/tech-recruiter-vancouver` (home city, can meet in person, hiring across Canada and the US). All three city pages now share `CityPage.tsx`; each page only holds its own copy. Linked in the footer and sitemap, each has its own OG image. SF and Vancouver have no hero photo yet (dark brand background).
- City page photos: San Francisco = Golden Gate Bridge by Maarten van den Heuvel, Vancouver = downtown and False Creek by Adrian Yu (both Unsplash License, credited in the hero corner). Files in public/places/.
- City pages: photo credit in the hero corner removed (Unsplash License does not require it); photographer names stay in the code.
- City pages: headings are back to "Tech recruiting for <city> startups." The line under each heading is now unique to the city (NY: fintech in Midtown to AI in Brooklyn; SF: where the next big AI startups are born; Vancouver: between the mountains and the ocean, gaming to climate tech).
- New city pages: `/tech-recruiter-toronto` (Canada's biggest tech hub, Bay Street fintech, calls planned around Eastern time) and `/tech-recruiter-seattle` (cloud giants and startups, team is just up the road in Vancouver on the same Pacific time, engineers moving from big tech). Footer, sitemap and OG images added.
- Toronto photo: skyline and CN Tower at sunset by Berkay Gumustekin; Seattle photo: Space Needle with Mount Rainier by Thom Milkovic (Unsplash License, public/places/).
- City pages: scroll parallax on the hero. HeroScroll.tsx sets --hero-p (0 to 1 as the hero scrolls away); the photo drifts down (up to 30%) and zooms from 1.05 to 1.15, the heading and text fade out and rise 60px. Off for reduced motion.
- New city pages: Montreal (AI research and creative tech, French/English language needs, Eastern time), Los Angeles (Silicon Beach, tech with media and entertainment, Pacific time), Las Vegas (more than the Strip, gaming tech to hospitality and fintech, relocation). City list now lives in src/content/cities.ts; the footer has its own "Cities" column and the sitemap reads the same list.
- Photos: Montreal (dusk skyline, Marc-Olivier Jodoin), Los Angeles (palms and downtown, Cedric Letsch), Las Vegas (Strip and Bellagio fountains, Yves Scheuber). Unsplash License, public/places/.
- New city pages: Austin (live music and fast-growing tech, relocation, Central time), Boston (universities, biotech and robotics, research backgrounds), Chicago (LaSalle Street trading to logistics and health tech, Central time), New Jersey (next to New York; fintech, pharma, Jersey City/Newark/Princeton; commuters). Footer city list is now two short columns.
- Photos: Austin (Lady Bird Lake, MJ Tangonan), Boston (Charles River, Jacob Licht), Chicago (aerial with Lake Michigan, Pedro Lastra), New Jersey (Jersey City railroad terminal, Gautam Krishnan). Unsplash License, public/places/.
- Home "By the numbers" (StatsSection.tsx, numbers in src/content/stats.ts): placements made, average days to signed offer, % still in role after a year, % of shortlisted candidates who get an offer. Empty values show as amber placeholders in the local preview only; the live site shows only filled-in numbers (nothing yet). Sits under Recent placements.
- By the numbers: each number counts up from 0 when it scrolls into view (CountUp.tsx; replays when you scroll back above it and down again; off for reduced motion). stats.ts has made-up `example` numbers (24, 28 days, 95%, 40%) shown ONLY in the local preview with an "Example" tag; the live site still shows only real `value`s (none yet).
- Swipe rows (How it works, Why Scalewrk, process cards on For Startups and For Candidates) now have the same controls as the testimonials carousel: round arrow buttons on each side, gradient active dot. Active card is tracked by position, arrows grey out at the ends.
- Carousel arrows and dots (testimonials and swipe rows) now glide with a custom ease-in-out scroll (~0.55s, src/lib/glide.ts) instead of the browser's smooth scroll; snapping pauses during the glide.
- Home order is now: Hero, logo strip, By the numbers (hidden live until real), Recent placements, What we do (grey), How it works (white), Why Scalewrk (grey), Our team (white), Testimonials (grey), CTA.
- By the numbers is now live with the example numbers, each tagged "Example" plus a note "Placeholder: these are example numbers, not real results yet" (showExampleStats = true in stats.ts). Replace with real values or set the flag to false.
- Section labels made consistent: "Where our team has recruited", "By the numbers" and "Recent placements" now use the same purple label style as other sections (e.g. "What we do"), centered.
- Mandeep education on the About card: University of British Columbia, BSc in Computer Science · British Columbia Institute of Technology (BCIT), New Media and Web Development (`education` field in founders.ts).
- About: education shows one school per line under an "Education:" label.
- About card: "Previously at" and "Education" merged into one "Background" list (briefcase icon for jobs, graduation cap for schools; name in bold, details underneath). Data is {name, detail} in founders.ts.
- Mandeep interests: removed Brazilian Jiu-Jitsu.
- Punit About card: "Experience recruiting for" folded into the same Background list (TikTok, PayPal, Sully.ai, each with "Recruiting"). Punit has no education or dates yet; add `education` / details in founders.ts when known.
- Background tweaks: Apple years removed; "University of British Columbia (UBC)"; Punit education added: BCIT, School of Business + Media.
- Home hero on phones: illustration now sits between the subheading and the two buttons (a second HeroNetwork copy, sm:hidden). Tablets and desktop keep it beside the text. Each copy has its own glow filter id (useId).
- Phone hero illustration made smaller (max 290px), so the two buttons show without scrolling on a typical phone.
- Hero illustration redesigned as a network: startups (Seed, Series A, Series C, Series E) on the left, talent (Full-Stack Engineer, AI Engineer, Head of Sales, Founding Engineer) on the right, the S in the middle as the connection. Curved lines from every pill to the S, faint mesh lines, "STARTUPS" / "TALENT" labels, and "matches": a blue pulse runs startup → S, then a purple pulse S → person. Tilt, Dock magnify, twinkles and the phone sizing are unchanged.
- Hero network polish: pills moved further out so the curves have room, blue-to-purple gradient lines (soft wide + crisp thin), a thin spine down each side through the ports, soft rings rippling out from the S. Dashed cross-mesh removed.
- Hero illustration back to the original design (S in the middle with role and stage pills around it, tilt and Dock magnify). The startups/talent network, match cards, orbits and network-graph experiments were all dropped.
- Hero illustration as a solar system: the S is now a sun (glowing purple-to-blue orb with a white S, breathing glow .net-sun-pulse, slowly turning rays .net-sun-spin); each role/stage pill is a planet on its own faint orbit ring; the lines are beams to the sun. Tilt and Dock magnify unchanged.
- Hero illustration: sun/planets version removed (back to the original). Added 24 more twinkling stars (36 total), scattered around the edges and between the pills.
- Stars throughout the Home page: StarField.tsx sprinkles tiny twinkling purple and blue dots (fixed seeded positions, 60% opacity) behind the content of the hero, By the numbers, Recent placements and every Section (Section has a new `stars` prop; Testimonials passes it through). Sits behind cards and text.
- More page stars: 50 per section (was 24), 60 in the hero, 30 in By the numbers and Recent placements. Illustration stars unchanged.
- Background stars now only in the Home hero (60); removed from every other section. Section keeps an optional `stars` prop for later.
- Home hero: 4 shooting stars (ShootingStars.tsx, .shooting-star in globals.css): purple-to-blue streaks with a glowing head, crossing top right to bottom left on staggered 9 to 13 second cycles. Hidden for reduced motion.
- Shooting stars less often: 3 stars on 21 to 24 second cycles (one about every 7 seconds). Extra 45 stars over the headline side of the hero (left half on desktop).
- Shooting stars now random (ShootingStars.tsx uses JavaScript): one at a time, a random 10 to 20 seconds apart, each with a random length (70 to 220px), spot, distance and speed.
- Shooting stars go in random directions (anything from down-right to down-left), starting on the side that keeps them crossing the hero.
- Hero illustration hover: the S now shifts 8px toward the mouse (was 24px), so it stays steadier.
- Hero illustration: its twinkling stars now sit outside the tilting layer, so they stay still when you hover; only the S, lines and pills react.
- Hero stars everywhere again (60 + 45 extra on the headline side), except behind the subheading: StarGuard.tsx hides any star that sits behind an element marked `data-no-stars` (re-checks on resize).
- Hero pills now bob with a GPU transform instead of margin-top, so the float is smooth (no pixel snapping).
- Hero illustration: Series C moved further left (angle nudge -6 → 6, distance 25 → 27) so it no longer sits on Founding Engineer's purple line. No overlaps at 1280 or 375 wide.
- Home hero comet (Comet.tsx, .comet in globals.css): every 30 to 50 seconds (first after 8 to 14) a comet with a long glowing tail drifts across on a gentle curve (CSS motion path), left or right at random, over 3 to 4.5 seconds. Hidden for reduced motion.
- Hero orbit drift (tablet and desktop): each pill, its line and its pulse slowly swing 3 to 5 degrees around the S and back on their own 20 to 31 second timing (.net-drift / .net-drift-counter, `rotate` property; Series A and Founding Engineer move in step). Off on phones (pills too close) and for reduced motion. Checked over a full minute at 1280: no overlaps, lines stay attached.
- Hero star flares (StarFlares.tsx, .star-flare): every 3 to 7 seconds a random spot flares into a four-point sparkle (10 to 20px, purple or blue), turns 90 degrees and fades over about 1.5 seconds. Never behind the headline or subheading. Off for reduced motion.
- Shooting stars rarer: a random 20 to 40 seconds apart.
- Hero scroll depth: StarField splits stars into 3 layers by size (small = far, drifts slower than the page; big = near, a bit faster); ScrollDepth.tsx sets --scroll on the hero. StarGuard re-checks while scrolling so no star slides behind the subheading. Off for reduced motion.
- Constellations removed from the hero.
- Mandeep is now "Head of Growth & Technology" (built the website, runs social media, networks at events, brings in companies and talent). About bio has a new first paragraph saying so. All "Punit or Mandeep runs every search" copy now says Punit runs every search (Home, For Startups comparison, all 12 city pages).
- Both are co-founders now: Punit "Co-Founder & Principal Recruiter", Mandeep "Co-Founder, Head of Growth & Technology". Home team intro says "Our co-founder Punit Singh…", About description says "Founded by Punit Singh and Mandeep Sajjan…", and the site's search-engine data lists both as founders. Removed the "Mandeep leads growth and technology…" bio paragraph.
- Bios use "he/him" after the first mention instead of repeating names (both founders are he/him). Why Scalewrk intro says "Every search run by a co-founder" so Punit is named once there (in the card).
- About: Mandeep's bio keeps the IT consulting line and it is also a Background row, so both cards have 4 Background rows. Bio p2 reworded.
- Phone hero fills the visible screen (100svh minus the header): the illustration takes the leftover space (up to 290px, smaller on short phones) and the two buttons sit right above the browser's bottom bar on first load.
- Home hero text pops up on page load, one piece after another (badge, each headline line, subheading, buttons). `.hero-pop` in globals.css; delay set per element with `--d`. Off for reduced motion.
- Hero illustration pops up too (phone 450ms, desktop 300ms, starts at 85% size via `--s`).
- Fewer shooting stars (every 40–70s) and comets (every 60–100s, first after 15–25s).
- Inner page heroes (PageHero in ui.tsx: Startups, Candidates etc.) use the same .hero-pop load animation.
- Hero illustration: pills (with lines and pulses) now slowly orbit the S together, one full turn every 2 minutes (ORBIT in HeroNetwork.tsx). Runs on phones too; checked no overlaps or edge clipping through a full turn at 375 and 1280 wide. Replaces the old back-and-forth drift.
- Hero background: chose option 3, dark night sky (.hero-night + linear-gradient(160deg, #0b1020, #141a3a 55%, #1e1b4b); white headline, slate-300 subheading, see-through badge, white-outline "Find a role"). Tried and dropped: lavender wash, aurora, twilight fade, dot grid.
- Orbit removed: pills stay in place again (no orbit or drift).
- Night sky hero: glassy pills (.net-pill / .net-pill-icon) and no glow on the S (.net-halo hidden, .net-logo no drop shadow). Tried and undone: dark header, lighter Scale/Talent, glowing button, horizon glow, fade strip.
- Liquid glass (globals.css, end of file + card rule after .tone-white): floating glass header (.glass-bar, fixed, 12px from the edges; pages leave room via `--header-space` (88px) on <main>; Home hero slides up under it with -mt so the night sky shows through; white full-width bar while the phone menu is open). .glass-dark on the hero badge, "Find a role" and the pills. Cards on white/grey sections are frosted glass, with a very faint purple/blue wash on those sections. RoleJumpBar sticks below the header.
- Header nav links are black (text-ink) instead of grey, so they read well on the glass bar.
- Fewer shooting stars again: first after 12–20s, then every 1–2 min. Comet: first after 40–60s, then every 2–3 min.
- Phone hero illustration: pills sit in neat rows (phoneSpots in HeroNetwork.tsx, `phone` prop on the phone copy) instead of the circle, so they never crowd. Checked at 390 and 320 wide: no overlaps (smallest gap 12px), no side scroll. Desktop layout unchanged.

- Floating liquid glass header removed: back to the plain sticky white header (no --header-space). Glass stays on the hero badge, "Find a role", the pills and the cards.
- Next.js upgraded 16.4.0 → 16.4.6 (2026-11-14): 16.4.0 had critical security advisories (npm audit), and `next build` stopped with a security error on first run. Run `npm audit` now and then.
- Hero pauses all its animations once it scrolls out of view (ScrollDepth.tsx sets data-offscreen; rule in globals.css). StarGuard also skips its scroll checks past the hero. Saves battery on phones.
- Recent placements: added LoanCrate (Staff Software Engineer – Platform, Series B, Mortgage AI / Fintech, Remote) as the newest, above Equall. Logo: /clients/loancrate.png (their 180×180 apple-touch-icon from loancrate.com).
- Home "What we do": the For Startups and For Candidates cards sit side by side on every screen. On phones the icon sits above the title and the text is smaller so both fit.
- Recent placements cards in the same row are always the same height (h-full on the card).
- Recent placements tags: slightly smaller chips that stay on one line from 640px up (they still wrap on phones, where the card is too narrow).
- Recent placements cards: green "Filled" badge with a check at the top right (just the check icon on phones under 380px wide).
- Recent placements cards: "Role filled" label removed (the green Filled badge says it). Only the website line (e.g. loancrate.com ↗) links to their site; the logo and name are not clickable.
- Mandeep bio rewritten to match his Cascadia bio: p1 "Mandeep powers the “AI” in our AI-powered sourcing…", p2 Apple (seven years, no dates) + IT consulting. Background list unchanged (Apple, IT consulting, UBC, BCIT).
- Scroll to top fix: <html data-scroll-behavior="smooth"> (layout.tsx) so Next.js 16 turns off our smooth scrolling while changing pages, and new pages open at the very top. The header logo on Home now glides back to the top (Header.tsx onClick) instead of doing nothing.
- Home: "Who you'll work with" (team) section removed. Bios live on About. Testimonials background flips to stay opposite the section before it.
- Mandeep photo replaced (2026-11-20): new suit headshot at public/founders/mandeep-sajjan-2026.jpg (new file name so caches pick it up). Bottom cropped off to remove a small ✦ watermark. About founder photos are now square frames (zoomed out; Punit's square photo shows in full). Optional `photoPosition` in founders.ts sets the crop; Mandeep uses "50% 0%" (from the top).
- Mandeep photo swapped again for a wider square headshot (public/founders/mandeep-sajjan-square.jpg, 1200×1200). The ✦ watermark on the suit was covered with nearby suit fabric. Shows in full in the square About frame, so no photoPosition needed.
- About founder cards: "Book a call with [name]" + LinkedIn link replaced by two side-by-side buttons, Email and LinkedIn. New `email` field per founder in founders.ts (PLACEHOLDER → falls back to info@scalewrk.ai). Personal calendlyUrl fields are no longer used on About.
- Founder emails set: punit@scalewrk.ai, mandeep@scalewrk.ai (About Email buttons).
- Punit LinkedIn set: https://www.linkedin.com/in/singh-punit/
- Mandeep LinkedIn set: https://www.linkedin.com/in/mandeep-sajjan/
- Footer Facebook icon is now the square version (rounded square with the f cut out) to match LinkedIn.
- Two new Home hero visuals to compare with the S illustration (HeroVisual.tsx picks one; `defaultHeroVisual` = "network" for now):
  - "map" (HeroMap.tsx + src/content/mapDots.ts): the US and Canada as glowing dots; every 3.2s an arc links two cities with a role pill (illustrative, no real placements).
  - "notifications" (HeroNotifications.tsx): phone-style updates from a search slide in, newest on top, three at a time (illustrative).
  Preview on any copy of the site with /?hero=map or /?hero=notifications. On phones both use the full width.
- Two more Home hero options (same switcher, HeroVisual.tsx):
  - "bridge" (HeroBridge.tsx): people (engineers, sales) on the left, startups (stage + industry) on the right; every 2.4s one pair lights up and a glowing line joins them through the S, with a "✓ Matched" tag.
  - "tracker" (HeroTracker.tsx): dark-glass card, roles move Planning → Shortlist → Interviews → Offer → Hired and the bars fill. Replaces the old hidden light tracker in page.tsx (showHeroTracker removed). Phones show 3 roles and no footer row so the buttons stay on screen.
  Preview: /?hero=bridge, /?hero=tracker. All five options keep the hero buttons on screen at 375×667.
- Bridge hero: 30 roles (incl. Engineering Manager, Head of Engineering, Staff, Platform, Security, ML, Sales Engineer, Enterprise Sales, Head of Growth, plus newer roles: AI Agent, Forward Deployed, GTM, Evals, AI Infra and Robotics Engineers) and 29 startup types (incl. AI agents, Defense tech, AI infra, Energy, Bio AI) (stage + industry) rotate through the cards. A match stays lit for 4s (STEP_MS); when it moves on, the two cards that were just matched flip to a new role and startup (never while lit). Slower, softer transitions. Under 380px wide the cards hide their icon and second line so every role fits.
- **2026-11-22:** The bridge is now the default Home hero (`defaultHeroVisual = "bridge"`). The S illustration and the other options stay available with /?hero=network (or map, notifications, tracker).
- **2026-11-22:** Bridge: added Product Manager, Head of Product, Product Designer and Head of Design (34 roles). Startup cards now pick a stage (Pre-seed to Series C) and an industry (28) separately, so every industry shows up at every stage over time.
- **2026-11-22:** Bridge: added marketing roles (Head of Marketing, Product Marketer, Demand Gen Manager, Content Marketer, Growth Marketer), 39 roles in all.
- **2026-11-22:** Bridge matches now make sense: each role lists the stages that hire it (Founding Engineer only Pre-seed/Seed; Head of X Seed to Series B; Staff, Platform and Enterprise Sales Series B/C; team-growth roles Series A to C), and specialist roles (Robotics, AI Agent, Evals, AI Infra, Forward Deployed, Mobile) only meet industries that hire them. The startup card is picked to fit the person it will be matched with next.
- **2026-11-22:** Bridge: 8 newer AI-era industries (AI coding, Voice AI, AI security, Humanoids, Autonomy, AI chips, Nuclear, Drug discovery), 36 in all, also added to the matching specialist pools (e.g. Humanoids and Autonomy for Robotics Engineer). Stage and industry picks now use pick(), which steps through a list in a scattered order that reaches every item (fixes Full-Stack always showing Seed).
- **2026-11-22:** Bridge: added Series D. Growing-team roles, Staff/Platform/Enterprise Sales and general roles can meet Series D; Founding Engineer and "Head of" roles cannot.
- **2026-12-03:** Removed the "Recent placements" section (LoanCrate card) from Home. ClientsSection and src/content/clients.ts are kept, so it can come back by adding `<ClientsSection />` after `<StatsSection />` in page.tsx.
- **2026-12-04:** LinkedIn banners in marketing/linkedin: profile (1584×396) and company page (1128×191), rendered at 2x with local headless Chrome from profile.html / company.html (shared banner.css, banner.js, icons.js and the Geist font). Same night sky, gradient headline and a still "bridge" match. Content stays clear of where LinkedIn puts the profile photo / page logo (bottom-left).
- **2026-12-04:** Mandeep's title is now "Co-Founder, Head of AI" (was "Co-Founder, Head of Growth & Technology"). Bio already leads with building the AI sourcing tools, so it stays.
- **2026-12-04:** Added "Claude Code" (terminal icon) to Mandeep's outside-work list, after Vibe coding.
- **2026-12-04:** Removed "Vibe coding" from Mandeep's outside-work list (Claude Code covers it).
- **2026-12-04:** Titles use "&" for both founders: "Co-Founder & Principal Recruiter" and "Co-Founder & Head of AI".
- **2026-12-04:** Mandeep bio reworded to match his Cascadia bio (manages the AI tools, automation and technical side; computer science background), keeping "AI-powered sourcing" (matches the Home hero) and the IT consulting line.
- **2026-12-04:** Mandeep: "IT consulting" is now "AI consulting" (bio and Previously at). He learned how each business worked, found where AI could help and trained their staff.
- **2026-12-04:** Shortened Mandeep bio paragraph 2 (Apple roles and CS are already in Previously at and Education).
- **2026-12-04:** Mandeep AI consulting wording: set up AI for businesses to help them grow, work better and make more money (no "trained their staff").
- **2026-12-04:** Dropped "make more money" from Mandeep's AI consulting line.
- **2026-12-04:** Mandeep bio names his Apple roles again: sales, the Genius Bar and Apple Business (Previously at too).
- **2026-12-04:** Removed "studied computer science" from Mandeep bio (shown under Education).
- **2026-12-04:** Punit bio updated with parts of his Cascadia bio: technical and corporate recruiting, focus on AI startups, handles the full hiring process (sourcing, screening, interviews, offers).
- **2026-12-04:** Punit bio says he "leads" (not "handles") the full hiring process, since Mandeep also helps with sourcing.
- **2026-12-04:** Mandeep bio: workflows "find strong candidates and match them with the companies they fit best" (client-focused; replaces "find candidates faster and automate repetitive tasks").
- **2026-12-04:** Mandeep bio: workflows "find the people who help startups grow fast".
- **2026-12-04:** Mandeep bio: workflows "help startups build the teams behind their growth".
- **2026-12-04:** Mandeep location: "Vancouver, Canada & Seattle, US" (fits one line on a 375px phone).
- **2026-12-04:** Seattle page: "Local to Seattle" card (Mandeep is in Seattle, rest of the team in Vancouver, same Pacific time) and the "Are you based in Seattle?" FAQ now says yes.
- **2026-12-04:** Mandeep location spelled out: "Vancouver, Canada & Seattle, United States" (wraps to two lines on phones). Rest of the site still says "the US".
- **2026-12-04:** Founder locations in local style: Punit "Vancouver, BC", Mandeep "Vancouver, BC & Seattle, WA" (matches job listings, one line on phones).
- **2026-12-04:** Mandeep AI consulting line ends "to help them grow" (dropped "and work better").
- **2026-12-04:** Mandeep bio and Previously at: "AI automation consultant" / "AI automation consulting" (matches his LinkedIn).
- **2026-12-04:** About contact buttons: Email icon in brand purple, LinkedIn icon in LinkedIn blue (#0a66c2).
- **2026-12-04:** Added "Boxing" (fist icon) to Punit's outside-work list, after Fitness.
- **2026-12-04:** Punit "Boxing" tag now uses a custom BoxingGlove icon (src/components/icons.tsx) instead of the fist.
- **2026-12-04:** Bridge redesign undone (back to the first design). The S in the middle is bigger: 56px on phones (was 44), 72px from tablets up (was 56). Lint skips marketing/ (LinkedIn banner scripts).
- **2026-12-04:** Bridge S a bit bigger again: 60px on phones, 80px from tablets up (13px line gap each side at 320px).
- **2026-12-04:** TODO.md has a new "Business setup" section at the top: register the business, money, domain and email, and before the first client pays.
- **2026-12-04:** Bridge S box is see-through glass (glass-dark) instead of white.
- **2026-12-04:** Bridge S floats on its own (no box), with a purple-blue glow; S is 44px tall on phones, 56px from tablets up.
- **2026-12-04:** Brighter S undone; the bridge S keeps the brand colours with a white glow instead.
- **2026-12-04:** Bridge S glow now matches the hero stars (light violet close in, soft sky-blue halo) instead of white.
- **2026-12-04:** Bridge S glow is drawn inside the logo (LogoMark `glow`): a spread-out, blurred copy of the S with the colours crossed (sky blue on the left where the S is purple, light violet on the right where it is blue), in the star colours.
- **2026-12-04:** Bridge S glow is now round like the sun: a blurred circle behind the S, sky blue on the left fading to light violet on the right.
- **2026-12-04:** Bridge S glow made bigger (circle r 230, blur 70 in logo units); cards sit above it (z-10).
- **2026-12-04:** Bridge S glow is real starlight colour: white centre fading to a cool blue-white edge (radial gradient), same size as before.
- **2026-12-07:** Chat profile icon: marketing/chat/scalewrk-chat-icon.png (1024×1024), the S with its starlight glow on the hero night sky; rendered from marketing/chat/icon.html with local headless Chrome. Content stays inside the middle circle for round crops.
- **2026-12-07:** Transparent chat icon: marketing/chat/scalewrk-chat-icon-transparent.png (1024×1024 RGBA, S and starlight glow, no sky or stars), from icon-transparent.html rendered with --default-background-color=00000000.
- **2026-12-09:** Business cards in marketing/cards/: card.html (?side=front, punit, mandeep; &trim=1 shows trim and safe lines). Print files are 1125×675 (3.75×2.25 in at 300 dpi = 3.5×2 in card + 0.125 in bleed): scalewrk-card-front.png (shared night-sky S, no glow), scalewrk-card-punit-back.png, scalewrk-card-mandeep-back.png. scalewrk-cards-preview.png shows them trimmed. No phone yet (still a placeholder). Backs have a QR code to https://scalewrk.ai/meet ("Scan to book a call"), generated with macOS CoreImage (CIQRCodeGenerator via a small Swift script) and stored as rows in card.html; checked with CIDetector. It only works once scalewrk.ai is connected.
- **2026-12-09:** Social banners in marketing/social/: x-header.html → scalewrk-x-header.png (1500×500; profile photo covers the bottom-left), facebook-cover.html → scalewrk-facebook-cover.png (1640×624; phones crop the sides, so content is centred). Both reuse marketing/linkedin/banner.css, banner.js and icons.js.
- **2026-12-09:** Logos in marketing/logos/ (from logo.html?v=…): scalewrk-profile.png (1024 night sky + S, no glow, round-crop safe), scalewrk-profile-white.png, scalewrk-mark.png and scalewrk-mark.svg (S only, transparent), scalewrk-logo-dark.png and scalewrk-logo-white.png (S + "scalewrk talent", transparent, trimmed with Pillow). scalewrk-logos-preview.png shows them all.
- **2026-12-09:** Hero bridge space theme (same matching concept): faint lines are dotted star trails; the lit pair gets comets (SVG animateMotion, a head with a fading tail, blue on the purple line and purple on the blue line) flying person → S → startup; nothing orbits the S (atom and solar-system versions were tried and removed); icon circles have planet shading (.bridge-planet); a blurred nebula sits behind (.bridge-nebula). The line SVG uses a 125×100 viewBox so circles stay round. Comets and moons only run when reduced motion is off (useSyncExternalStore on the media query).
- **2026-12-09:** Added Systems Engineer to the Hero bridge only (Series A–D, only with hardware-heavy industries: robotics, defense, space, energy, humanoids, autonomy, AI chips, nuclear, climate tech).
- **2026-12-09:** Hero bridge cards float slowly (±5px up and down, drifting 3px towards the S, 6–9 s each, out of step) via .bridge-float + floatStyle(); uses transform so it does not clash with the translate centring or the lit scale. Cards have a very faint glass fill and no border; the lit pair shows through a glowing planet icon. Off with reduced motion.
- **2026-12-09:** Hero bridge pairings are random: pairAt(seed, step) builds the sequence from a seed picked once per visit in the browser (server uses 0, first match is always [0, 0]); the next pair never reuses the card rows just lit, so a card never changes while lit. Stage and industry rules still apply.

- **2026-12-17:** Connected scalewrk.ai (DNS in Cloudflare, in Punit's account; Mandeep is an Administrator). Then moved hosting from Vercel to Cloudflare, because Vercel's free plan is non-commercial. The site is now a static export (`output: "export"`, `images.unoptimized`), served by Cloudflare Workers static assets (`wrangler.jsonc`). Static export has no image optimization, so city photos were shrunk to 1600px wide (~300 KB each). Redirects moved to `public/_redirects`; `public/_headers` serves the extension-less OG images as PNG. Metadata image routes need `export const dynamic = "force-static"`. With no open jobs, `/jobs/[slug]` builds one placeholder page (`/jobs/none`) that shows the 404.
- **2026-12-17:** scalewrk.ai now served by Cloudflare (Worker `scalewrk`, custom domains scalewrk.ai and www.scalewrk.ai; Redirect Rule sends www to the root). Vercel no longer serves the site.

## 2026-12-23: Home hero video
- The hero background is a 10-second flight from Earth to San Francisco, New York and back to Earth, at its natural speed (slowing it down made it stutter, so longer versions need longer footage) (`src/components/HeroVideo.tsx`, files in `public/hero/`). It loops: the last 20 frames of the source are cross-faded into the first 20, so a new clip needs the same treatment. It pauses when scrolled out of view. Reduced motion, data saver and blocked playback get the still.
- It's fetched as a whole file because the host doesn't answer range requests, which iPhones need for a normal video src.
- The terminal moved from the hero to the "What we do" section.

## 2026-12-23: Home headline
- Home hero now reads "AI-powered search. / Human connection." (second line light blue, `text-ice`), with "We help venture-backed startups hire engineers, AI specialists and sales leaders across the US and Canada." The pre-seed pill above the headline is removed. The two side-by-side buttons ("Book a call", outlined "Find your next role") are the original design; a text-link version was tried and undone.

## 2026-12-23: Home polish (impeccable)
- "Why work with us" is rows with lines instead of a fourth card grid. The small "// label" above headings is gone on Home (the headings already said it); other pages still have it.
- Home text links have arrows again. The bottom call band puts its button on the right on desktop (all pages) and takes a `className` for spacing.

## 2026-12-25: Clearer forms, Astryx removed
- Astryx (Meta's design system) was tried on Share your profile and removed: it made that page about 70% heavier.
- Its best ideas now live in our own fields (`src/components/Form.tsx`), so all three forms have them: a message under each field that needs fixing (focus goes to the first one), "Required" or "Optional" on every field and darker field edges (`--color-field`). Set a field's message with `error`.
- LinkedIn fields use `type="linkedin"`: people can leave out https:// and we add it before sending.
- The resume can be dragged in and removed. Wrong file types and files over 10 MB are caught when chosen.

## 2026-12-26: 21st.dev tool added
- `@21st-dev/cli` is a dev tool for finding ready-made components on 21st.dev. Nothing on the site uses it. Run it as `DO_NOT_TRACK=1 ./node_modules/.bin/21st search "logo cloud"` (turns off its usage reports). It needs `21st login` first; free accounts get a small number of component downloads a day.
- `21st setup` was not run, because it connects itself to every code editor. Restyle anything taken from it to match our colors and fonts.
- To remove: `npm uninstall @21st-dev/cli`.

## 2026-12-26: "Roles our team has filled" layout
- Three white cards of the same size (`src/content/clients.ts`). Side by side on computers, stacked on phones and tablets. A version with one big card was tried first; Mandeep wants them all the same size and color.
- Phones (2027-01-01): the three cards stack like a deck as you scroll. The sticking is plain CSS (`.card-stack` in globals.css); `StackMotion` in Motion.tsx shrinks the cards underneath a little. Off for reduced motion and on short screens. If a fourth card is added, give it its own `top` and margin in `.card-stack`.
- The menu bar now goes dark only when both sides of the middle are over navy (`Header.tsx`), so a navy card on one half does not flip it.

## 2027-01-01: New Home hero video (branch `hero-teams`, not live yet)

- The clip fills the whole first screen with the words on top: left and centred on computers and tablets. On phones the words are at the top and the buttons at the bottom. "Book a call" is white there (`.hero-cta` in globals.css) so it stands out from the picture; it stays blue everywhere else. The clip is darkened strongly behind the words on phones (a blue panel was tried and dropped). `.hero-shade` in globals.css darkens it only behind the words. On phones the nav bar has no background at the top of Home (`clear` in `Header.tsx`), so the clip reaches the top edge; the glass bar comes back on scroll.
- `public/hero/growth.mp4` (computers) and `growth-small.mp4` (phones: a tall cut that follows the action, made with `marketing/hero-flyover/phone-crop.py`): a silent 37-second loop that shows a startup growing. Earth, down through the clouds, San Francisco, a small team, New York, a bigger team, Seattle, a large team, Los Angeles, a team watching their rocket lift off, up through the clouds to Earth.
- Made from nine short video clips (Earth, San Francisco, small team, New York, medium team, Seattle, large team, Los Angeles, rocket launch) and one cloud picture the user created in Google Flow. The people and rooms are AI-generated, not clients. The city and team names in the corner were removed (user's request).
- The camera movement is drawn in `marketing/hero-flyover/index.html` (HyperFrames): it flies into a lit window of each building and back out of the team's window, then climbs diagonally to the next city (up and left to New York, up and right to Seattle and Los Angeles). At the end the camera follows the rocket into the clouds, which open onto Earth. In Los Angeles the camera flies into the office building. The launch room clip is fitted to the glass front of the building frame by frame (`front` and `room()` in `index.html`), and fades in only when you are close, at full speed (showing it from far away looked messy), and the rocket outside is painted out (`withoutRocket`) so there is only one (an empty building, a fade, a sweep and a zoom straight at the rocket were tried and dropped). In Seattle it dives down and left into the dark tower by the water, which becomes the office tower. The pictures stay on this computer (`assets/` is not in git).
- `HeroVideo.tsx` plays it.
- People who turn off motion or save data get the still Earth.
- The version before it (seven cities, `flyover.mp4`) is in the git history (commit a524ccd).
