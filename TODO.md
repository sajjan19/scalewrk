# To-do reminders

Things still to fill in or decide. Everything below currently has a dummy value or placeholder on the site, so nothing is broken in the meantime.

**Tip:** search the code for `PLACEHOLDER` to find every spot. On the site, placeholder text shows as an amber highlighted box.

When you finish an item, tick it here (`[x]`) and update PROJECT_NOTES.md.

---

## Business setup (do first: the rest depends on it)

Order (and which card pays):
1. ~~Buy `scalewrk.ai` on Cloudflare now: ~$220, personal card.~~ Done (Dec 2026), in Punit's Cloudflare account.
2. ~~Incorporate in BC: ~$380, personal card.~~ Done (Dec 2026).
3. Start the Google Workspace 14-day free trial: $0.
4. Open the business bank account with the incorporation papers: ~$0–6/month.
5. Once the business card arrives, put Google Workspace (~$20–24/month) and every later cost on it. The company pays back the personal-card costs (keep receipts).
6. Free, any time: website move to Cloudflare, LinkedIn page, Paraform waitlist, agreement drafts, BD list.

**Decision: do it ourselves, cheapest setup.** Budget (CAD, estimates as of mid-2026, check before paying):
- BC incorporation: ~$380 once (~$350 filing + ~$30 name request). BC beats federal because federal + BC registration costs more.
- Domain `scalewrk.ai` on Cloudflare: ~$220 for the first 2 years (US$160), then ~$110/yr. Optional `scalewrk.com` ~$15/yr.
- Hosting: move the site from Vercel to Cloudflare, $0 (Vercel's free plan is non-commercial; Pro is ~US$20/month).
- Email: Google Workspace Business Starter for punit@ and mandeep@ (~C$20–24/month for 2, ~C$240–290/yr). info@ is a free alias, not a third licence.
- Forms: Formspree free (ask for a resume link, not an upload), $0. Calendly free, $0.
- RBC business account: ~$0–6/month (ask about the first-year fee waiver).
- Agreements from templates, LinkedIn page, Paraform waitlist, BD list: $0.
- **Total: ~$600 upfront + ~$20–30/month.** Later, as needed: Formspree paid (~US$15/month), WA business license (~US$50–90).

### Register the business
- [ ] **Talk to an accountant** who knows Canada–US (cross-border) work. Punit is in Vancouver, Mandeep in Vancouver and Seattle, and clients will be in both countries, so the structure matters for tax.
- [x] **Choose a structure** (chose a BC corporation): BC partnership or sole proprietorship (quick, cheap), or a BC corporation (protects personal assets, can save tax as you grow). Maybe a Washington LLC later if much of the revenue is from the US.
- [x] **Register with BC Registries**: incorporated in BC as Scalewrk Talent Inc. (Dec 2026). Brand "scalewrk talent" matches, so no assumed-name filing is needed.
- [ ] **Company records**: save the Certificate of Incorporation, Notice of Articles and Articles. Set up the minute book, the share register (who owns which shares) and the transparency register (required for BC private companies).
- [ ] **Issue shares** to Punit and Mandeep, matching the co-founder agreement.
- [ ] **BC annual report** every year, within 2 months of the incorporation anniversary (~$43). Missing it can get the company dissolved.
- [ ] **Corporate tax return (T2)** every year, even with no revenue.
- [ ] **CRA Business Number**: BC incorporation usually issues one automatically. Find it on the incorporation papers or in CRA My Business Account.
- [ ] **GST/HST**: register once revenue passes $30K over four quarters (or earlier by choice).
- [ ] If you set up in Washington: **EIN**, **WA business license** and **B&O tax** registration.
- [ ] **Co-founder agreement**: ownership %, roles, how money is split and what happens if someone leaves. Do this before money comes in.
- [ ] **Trademark "Scalewrk"** (optional, later).

### Money
- [ ] **Business bank account**: open after registering (the bank asks for the papers). Pick one that handles CAD and USD, since US clients pay in USD.
- [ ] **Invoicing**: QuickBooks, Wave or Stripe Invoicing.
- [ ] **Bookkeeping**: keep business and personal spending separate from day one.

### Domain and email
- [x] **Buy scalewrk.ai**: bought on Cloudflare (Punit's account; Mandeep added as Administrator).
- [ ] **Email on the domain** (Google Workspace Business Starter): create punit@ and mandeep@scalewrk.ai, and add info@ as a free alias. The site already shows these addresses, so mail to them bounces until this is done.
- [x] **Connect the domain**: done, now served by Cloudflare.
- [x] **Move hosting to Cloudflare**: live on Cloudflare Workers (project `scalewrk` in Punit's account, builds on every push to main). www redirects to scalewrk.ai with a Cloudflare Redirect Rule. Test address: scalewrk.punitsingh95.workers.dev
- [x] **Delete the old Vercel project**: deleted (Dec 2026).
- [x] **Cloudflare Web Analytics**: on for scalewrk.ai (automatic setup, no code). See Cloudflare → Analytics → Web analytics.
- [x] **Limit Cloudflare's GitHub access**: the Cloudflare app on GitHub can only see sajjan19/scalewrk.

### Before the first client pays
- [ ] **Client agreement**: fee (usually a % of first-year salary), payment terms and a replacement guarantee if a hire leaves early.
- [ ] **Professional liability (E&O) insurance**.
- [ ] **Candidate privacy**: you'll hold resumes, so follow BC and Canadian privacy rules (and have a lawyer review the privacy page, below).

## Before launch (links and accounts)

- [ ] **Calendly link**: create the intro-call event, then paste its link into `src/content/site.ts` → `calendlyUrl`. Until then, Contact and /meet show an amber box with an "Email us to book" link.
- [ ] **Formspree: Contact form**: create the form at formspree.io, send it to info@scalewrk.ai, and paste the URL into `site.ts` → `forms.contact`.
- [ ] **Formspree: Testimonials form**: same steps, `forms.testimonials`.
- [ ] **Formspree: Engineers form**: same steps, `forms.engineers`. See "Resume uploads" below.
- [x] **LinkedIn company page**: https://www.linkedin.com/company/scalewrk (page name "scalewrk.ai"; Mandeep and Punit are both super admins). Profile done: logo, banner, tagline, About, specialties, founded 2026, Vancouver BC (no street address). Updated 2026-12-18 to the new look: logo and banner from marketing/linkedin/2026-12, tagline "US & Canada", About says "pre-seed to Series C+" and "Based in Seattle & Vancouver". Personal banners for Punit and Mandeep are in the same folder (not uploaded).
- [ ] **X (Twitter) URL**: `site.ts` → `social.x`. Used in the footer.
- [ ] **Instagram URL**: `site.ts` → `social.instagram`. Used in the footer.
- [ ] **Facebook URL**: `site.ts` → `social.facebook`. Used in the footer.
- [ ] **Phone number**: replace the fake `(555) 555-0123` in `site.ts` → `phone`. Used in the footer and on the Contact page. Once it's real, it can also go in the /meet contact card (`public/scalewrk.vcf`).
- [x] **Deploy to Vercel**: live at https://scalewrk.vercel.app
- [x] **Connect domain**: scalewrk.ai is live

## Website audit follow-ups (2026-12-21, from Claude's audit and ChatGPT's audit)

Email, Calendly, Formspree, the phone number, the social links and the privacy page come first. They're listed under "Email on the domain", "Before launch" and "Legal".

### Explain "AI-powered sourcing"
Nothing on the site explains it yet. Copy to add once the two questions below are answered:
- [ ] **For Startups, "Find people" step:** "AI searches LinkedIn and ranks the best matches" and "Punit screens every one before you see them".
- [ ] **For Startups FAQ, "How do you use AI?":** "AI searches LinkedIn and ranks profiles against your role, so we find strong people faster. Punit then screens every candidate himself. AI never decides who makes your shortlist."
- [ ] **Share profile:** replace "A real person reviews it. No bots." with "A real person reviews it. AI never turns you down."
- [ ] **Privacy:** "We use AI to search public LinkedIn profiles and rank them against a role. A person makes every decision about who we contact or put forward."
- [ ] **Question 1:** does a person look at the profiles AI ranks low, and does AI ever sort the ones people send in? If it filters anyone out by itself, soften the promises above.
- [ ] **Question 2:** how does the AI search LinkedIn? LinkedIn bans scraping and most automated tools. If it isn't an approved tool, write "AI searches for people who match" instead.

### Quick fixes
- [ ] Hide the fake phone number and the X, Instagram and Facebook links until they're real.
- [ ] Privacy page says the site runs on Vercel. It's Cloudflare now, with Cloudflare Web Analytics.
- [ ] Use the same location everywhere: About says "Vancouver", the Home terminal says "Seattle & Vancouver".
- [ ] Trim each founder's interests to 3 or 4.
- [ ] Add security headers (the live site sends none).

### Decide with Punit
- [ ] **Focus:** lead with AI and engineering for venture-backed startups, with sales second, and stop advertising "any other role"?
- [ ] **Recent placements:** bring back Equall and LoanCrate (removed 2026-12-03)? They came through Paraform, so check permission and label them as the team's experience, not Scalewrk clients.
- [ ] **How clients pay:** upfront fee or not, replacement guarantee and exclusivity. Then add them to the FAQ.
- [ ] Do candidates pay nothing? If so, say it on For Candidates.

### Design
- [ ] Add a founders section to Home.
- [ ] Add a short "Roles we hire" section to Home.
- [ ] Add one or two sentences under the For Startups headline.

## Founder info (`src/content/founders.ts`)

- [x] Punit: other companies recruited for (TikTok, PayPal, Sully.ai)
- [x] Punit: location (Vancouver)
- [x] Punit: LinkedIn URL (https://www.linkedin.com/in/singh-punit/)
- [x] Punit: email (punit@scalewrk.ai)
- [x] Punit: photo (`public/founders/punit.jpg`)
- [x] Mandeep: bio with prior roles (Apple, 2018–2025: sales, Genius Bar, Apple Business)
- [x] Mandeep: LinkedIn URL (https://www.linkedin.com/in/mandeep-sajjan/)
- [x] Mandeep: email (mandeep@scalewrk.ai)
- [x] Mandeep: photo (`public/founders/mandeep.jpg`)

## Founder booking links (optional)

- [ ] Personal Calendly links for Punit and Mandeep: `calendlyUrl` in `src/content/founders.ts` (until then, both About buttons use the shared calendar)

## Decisions

- [ ] **Resume uploads**: Formspree only accepts files on paid plans (Personal or higher). Upgrade, switch the Engineers form to a free attachment service (ask Claude), or set `resumeUpload: false` in `site.ts` to hide the upload field.
- [ ] **Promises in the copy**: keep or soften each one:
  - "Every search run by Punit" / "Punit runs every search" (Home, Startups, city pages)

## Company logos (founders' experience strip)

- [x] Official logo files for TikTok, PayPal and Sully.ai are in `public/logos/`
- [x] Sully.ai logo

## Testimonials

- [ ] After each placement, send the client and engineer `https://scalewrk.ai/testimonial`
- [ ] Replace the 6 example quotes in `src/content/testimonials.ts` with approved real ones (set `example: false`), or set `showExampleTestimonials = false`

## Results numbers (Home "By the numbers")

- [ ] Fill in real numbers in `src/content/stats.ts` once you have them (placements made, average days to signed offer, % still in role after a year, % of shortlisted candidates who get an offer). Each one shows on the live site as soon as it has a value. Right now the live site shows EXAMPLE numbers (tagged "Example"); replace them or set `showExampleStats = false`.

## Clients

- [ ] When you have clients who agree to be listed: replace `[Client 1]`… in `src/content/clients.ts` with real names (optional logo in `public/clients/`). The placeholder note disappears automatically

## Jobs board

- [ ] Add company logos to real job listings: put the file in `public/companies/` and set `companyLogo` in `jobs.ts`
- [ ] Replace the example listings in `src/content/jobs.ts` with real jobs (set `example: false`), or set `showExampleJobs = false` to hide them

## Legal

- [ ] Privacy page: set the "last updated" date and have a lawyer review it (`src/app/privacy/page.tsx`)

## After launch

- [ ] Fill a test submission on all three forms and confirm the emails arrive at info@scalewrk.ai
- [ ] Book a test call through the Calendly embed
- [ ] Check link previews with LinkedIn Post Inspector, then by sharing a link on X and in Slack
- [ ] Add the site to Google Search Console and submit `https://scalewrk.ai/sitemap.xml`
- [ ] Make a QR code pointing to `https://scalewrk.ai/meet` for events
- [ ] Optional: send official logo SVG files to replace the redrawn mark
- [ ] Optional: individual role pages (e.g. `/roles/ai-ml-engineers`) for stronger SEO
- [x] Team titles: Punit "Co-Founder & Principal Recruiter", Mandeep "Co-Founder & Head of AI" (changed from Head of Growth & Technology on 2026-12-04) (confirm with Punit)
- [ ] Approve the mission and vision wording with Punit (`statements` in `src/app/about/page.tsx`)

## Future

- [x] Hero photos for the San Francisco and Vancouver pages (Unsplash: Maarten van den Heuvel, Adrian Yu)

- [ ] **Bring back "Roles we hire"** on Home and New York (12 role tiles): set `showRolePreview = true` in `src/content/roles.ts`.
- [ ] **Bring back the Roles page** (/roles, all engineering and sales roles) once the team is bigger: set `showRolesPage = true` in `src/content/roles.ts`. Its menu, footer and sitemap links and the "See all roles" links come back automatically.

- [ ] **Bring back a Partners page** (referrals from VCs, accelerators, startup lawyers, fractional CFOs). Removed on 2026-10-14 to keep the site to two audiences (startups and engineers). Bring it back once referrals are a real channel. Decide first:
  - the referral thank-you or fee
  - whether to offer partners hiring talks or office hours
  - a Formspree form for partners
  The old page, its form (`PartnerType.tsx`), the Home "For partners" card, the /meet card and 2 example testimonials can be restored from git: `git show 2bd2c24:src/app/partners/page.tsx`.
- [ ] Confirm Equall agreed to be listed under "Recent placements" on the Home page (`src/content/clients.ts`).
- [ ] Jobs are hidden until the first real job is added: add it in `src/content/jobs.ts` with `example: false` and every jobs section and link comes back automatically.
