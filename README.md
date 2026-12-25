# MEANT4SKILL Development Foundation website

The website of MEANT4SKILL Development Foundation (MSDF), in English and Hindi. MSDF is a Section 8 company
for skill development, established in 2014.

- Static site built with Astro 7, TypeScript and Tailwind CSS 4.
- Hosted on Cloudflare Workers as static files (free `workers.dev` address). No server, database, CMS or login system.
- Forms are handled by Tally. Analytics use Cloudflare Web Analytics.
- All content lives in structured files in this repository.

The website shows only verified information. Content that is not yet approved stays hidden, and the
build fails if unverified content is marked as public. See [Publication rules](#publication-rules).

## Contents

- [Run the site locally](#run-the-site-locally)
- [Project structure](#project-structure)
- [Publication rules](#publication-rules)
- [Editing content](#editing-content)
- [Forms (Tally)](#forms-tally)
- [Environment variables](#environment-variables)
- [Deploy to Cloudflare Workers](#deploy-to-cloudflare-workers)
- [Brand, photography and design](#brand-photography-and-design)
- [Content from the earlier brief](#content-from-the-earlier-brief)
- [Content still needed](#content-still-needed)
- [Known limitations](#known-limitations)

## Run the site locally

Requirements: Node.js 22.23.4 or later (see `.node-version`) and npm.

```bash
npm install
```

```bash
npm run dev
```

The site opens at http://localhost:4321. Hindi pages are at http://localhost:4321/hi/.
In development, yellow editorial notes show what content is missing and which file to edit.
These notes never appear in production.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server. |
| `npm run build` | Builds the static site into `dist/`. |
| `npm run preview` | Serves the built site from `dist/`. |
| `npm run check` | Type-checks the project and validates all content files. |
| `npm run lint` | Runs ESLint, including accessibility rules. |
| `npm run check:links` | Checks every internal link and anchor in `dist/`. Run it after a build. |
| `npm run verify` | Runs check, lint, build and the link check in order. Run it before every push. |

## Project structure

```text
public/                  Files served as they are: icons, Open Graph image, PDFs, _headers, _redirects
scripts/check-links.mjs  Internal link checker for the built site
src/
  assets/images/         Optional site photographs (hero, overview)
  components/            Reusable components (layout, ui, home, about, impact, media, forms ...)
  content/               Content collections (YAML and Markdown), one folder per type
  content.config.ts      Content schemas and publication rules
  data/                  Organisation name, site configuration, navigation, statistics, states, social links
  i18n/                  English (en.ts) and Hindi (hi.ts) interface and page text
  layouts/               Page shell with metadata and structured data
  pages/[...locale]/     Every page, generated once in English (/) and once in Hindi (/hi/)
  scripts/               Small client scripts (menus, carousels, counters, gallery, forms)
  styles/global.css      Design tokens and component styles
```

Every page file in `src/pages/[...locale]/` builds two pages: `/about/` and `/hi/about/`, for example.
Components read the page language from the address, so a new page needs no extra wiring.

## Publication rules

These rules are enforced in `src/content.config.ts`. A build fails with a clear message when an entry breaks them.

| Content | Shown on the website only when |
| --- | --- |
| Work area | `status: published` |
| Leadership profile | `status: published` |
| Event | `status: published`, `confirmed: true` and a `startDate` |
| Testimonial | `status: approved`, `consent: true`, `illustrative: false` and an approved quote |
| Partner | `status: verified`. Its logo shows only with `logoPermission: true` and a logo file |
| Publication | `status: published` and its PDF exists in `public/` |
| Gallery item | `status: published` and `consentConfirmed: true` |
| Vacancy | `status: open`, an application link or email, and a deadline that has not passed |
| Announcement | `status: published` and within its publish and expiry dates |
| Story section (About) | `status: published` |
| Statistic | `status: 'published'` with a number (in `src/data/statistics.ts`) |
| Apps page and app links | At least one app or login link is set |

Example files contain text in square brackets such as `[Replace with full name]`. A public entry that
still contains `[Replace` fails the build, so placeholder text can never be published by mistake.

Dates are compared with the date of the build. Rebuild the site regularly so expired events,
announcements and vacancies disappear. See [Scheduled rebuilds](#scheduled-rebuilds).

## Editing content

Each content type has a folder in `src/content/`. One file is one entry. The file name becomes its
identifier, so use lowercase words joined by hyphens, for example `meera-sharma.yaml`.

Text that appears in both languages is written as:

```yaml
title:
  en: Training the Trainers
  hi: प्रशिक्षकों का प्रशिक्षण
```

The `hi` value is optional. When it is missing, Hindi pages show the English text, marked with the
correct language and an "Available in English only" label, so languages are never mixed silently.

Images go in the same folder as the YAML file and are referenced with `./file-name.jpg`.
Astro resizes and compresses them at build time. Always add alt text.

### Organisation name

File: `src/data/organisation.ts`. The interface text, logo, footer, contact page and structured data read
the name from this file. Content files, the legal pages and `public/site.webmanifest` write the name in full,
so search for the old name in `src/content/` and `public/` if it changes.

### Leadership profiles

Folder: `src/content/leadership/`. The Board of Directors and the Advisory Board are published. There are also
three example drafts, one per tier.

1. Copy `example-board-member.yaml`, `example-advisor.yaml` or `example-managing-director.yaml`.
2. Rename the copy, for example `full-name.yaml`.
3. Set `tier` to `board`, `advisory` or `managing-director`. Use `order` to sort within a tier.
4. Fill in `name`, `designation` and `bio`. You can also add `background`, or a `message` for a Managing Director.
5. Put the photograph next to the file, then add `photo: ./full-name.jpg` and `photoAlt`. Use a square photograph
   of at least 400 x 400 pixels.
6. Set `status: published`.

A profile without a photograph shows the initials of the person.

### Events

Folder: `src/content/events/`. The three events there (Bengaluru, Delhi, Jaipur) come from the earlier brief.
They are drafts because they are not confirmed.

1. Add `startDate: YYYY-MM-DD` and, for multi-day events, `endDate`.
2. Replace the description. Optionally add `image`, `imageAlt` and `registrationUrl`.
3. Set `confirmed: true` and `status: published`.

Past events disappear automatically at the next build.

### Partner logos

Folder: `src/content/partners/`. Copy `example-partner.yaml`.

- Set `status: verified` only after the partnership is confirmed in writing.
- Put the logo file (SVG or PNG) next to the YAML file and add `logo: ./logo-file.svg`.
- Set `logoPermission: true` only when the partner has given written permission to show its logo.
- `category` is one of `rsetis`, `banks`, `csr`, `government`, `ngos`, `education`, `other`.

Verified partners without logo permission are listed by name only. Logos appear on the
Collaborations page, the home page and the footer.

### Publications, reports and newsletters

1. Put the PDF in `public/documents/`, for example `public/documents/research/annual-report-2026.pdf`.
2. Copy `src/content/publications/example-publication.yaml`.
3. Set `category` (`case-study`, `sop`, `policy-paper`, `research-report`, `impact-assessment`,
   `publication` or `newsletter`), `title`, `description`, `date` and
   `file: /documents/research/annual-report-2026.pdf`.
4. Optionally add a cover image as `thumbnail: ./cover.jpg`.
5. Set `status: published`.

Research categories appear in the Research & Knowledge Hub. Newsletters and general publications
appear on the Media & Events page. Download buttons show the file type and size automatically.

### Press releases and media coverage

Folder: `src/content/press/`. Copy `example-press-release.yaml`. Set `type` (`press-release`,
`coverage`, `mention` or `announcement`), `title`, `date`, and either `url` (the article) or `file`
(a PDF in `public/documents/`). Set `status: published`.

### Media gallery

Folder: `src/content/gallery/`. Copy `example-photo.yaml`.

- Photos: `type: photo`, `image: ./photo.jpg`, `alt`, `category`, optional `caption` and `date`.
- Videos: `type: video`, `youtubeId: <11-character ID>` (or `videoFile: /media/file.mp4`), and an
  `image` to use as the thumbnail.
- Set `consentConfirmed: true` only when the people shown agreed to publication, then `status: published`.

The Media & Events page shows the six newest items. "View all media" appears when there are more,
and leads to `/media-events/gallery/` with category filters and a full-screen viewer.

### Success stories

Folder: `src/content/testimonials/`.

- `rita-devi-illustrative.yaml` is an illustrative example. It has `illustrative: true`,
  so it can never be published. Do not edit it into a real testimonial; copy it instead.
- For a real testimonial: set `name`, `role` (`trainer`, `trainee`, `entrepreneur` or `institution`),
  `location`, `sector`, the approved quote in `quote.en` and/or `quote.hi`, an optional photo or
  `youtubeId`, then `consent: true`, `illustrative: false` and `status: approved`.
- `featured: true` puts a testimonial first.

Approved stories appear on the home page, the Impact page (Beneficiary Speak) and `/success-stories/`.
A quote is shown in its original language when a translation has not been approved.

### State-level impact data

File: `src/data/india-states.ts`. It lists all 28 states and 8 union territories with their
ISO 3166-2 codes. Every record starts as `status: 'pending'`. To publish a state:

```ts
{
  code: 'MH',
  name: { en: 'Maharashtra', hi: 'महाराष्ट्र' },
  type: 'state',
  region: 'west',
  data: {
    status: 'published',
    trainers: 1200,
    beneficiaries: 15000,
    programmes: [{ en: 'Train the Trainers', hi: 'प्रशिक्षकों का प्रशिक्षण' }],
    activity: { en: 'Short verified description.', hi: '...' },
    asOf: '2026-10-31',
    source: { en: 'MEANT4SKILL programme records' },
  },
},
```

Leave out any field that is not verified. Never estimate figures.

### Statistics and the impact dashboard

File: `src/data/statistics.ts`.

- `headlineStats` holds three figures from the earlier brief (10,000+ trainers, 1,00,000+ beneficiaries,
  28 states). They are hidden, because MSDF has not confirmed them. After you publish them, they appear on
  the home page and the Impact page.
- `impactIndicators` holds the dashboard: trainers trained, trainees certified, CSR projects
  implemented and partnerships formed. They show "verified figure pending" until you add a `value`
  and set `status: 'published'`.
- Add `asOf` and `source` so readers know how current a figure is.

Numbers are formatted in the Indian system (1,00,000) in both languages.

### Careers

Folder: `src/content/careers/`. Copy `example-opening.yaml`, fill in the role, add `applyUrl`
(a Tally form or another page) or `applyEmail`, optionally a `deadline`, then set `status: open`.
When no role is open, the page says there are no current vacancies and shows the expression of interest form.

### Announcements strip

Folder: `src/content/announcements/`. Copy `example-announcement.yaml`, write the text, optionally an
`href` (an internal path such as `/media-events/` or a full link), `publishDate` and `expiryDate`,
then set `status: published`. The strip appears above the home page hero only while an announcement is active.

### About page: vision, mission, story and philosophy

- `src/content/about/statements.yaml` holds the vision, the mission and the quotation from Mahatma Gandhi.
  Add `attribution` when a statement is a quotation.
- `src/content/about/story.yaml` holds the "Our story" sections. "Why the foundation was established" and
  "How we work" are published. "Institutional development and growth" is a draft that needs verified milestones.

### Work areas

Folder: `src/content/work-areas/`. One file per work area. The file name is the page address, for
example `training-the-trainers.yaml` becomes `/what-we-do/training-the-trainers/`. Each file holds the
title, summary, overview, focus items, audiences, an optional note and the call to action.
`icon` must be a name from `src/data/icon-names.ts`.

Only areas with `status: published` appear. `order` sorts them, and the website numbers and counts them
automatically. The home page links to `skill-development-programmes`, `assessment-certification` and
`surveys-impact-assessment`, so keep those three published.

### Contact information

File: `src/data/site-config.ts`, section `contact`. It holds the postal `address` (English and Hindi),
`email` and `phone`. The email is not supplied yet. For the office map, add `map.latitude` and `map.longitude`. The map uses
OpenStreetMap and needs no API key. Missing values are simply not shown.

### Social media accounts

File: `src/data/social-links.ts`. Add the full `https://` link of each official account. Platforms
without a link are hidden everywhere.

### App links and Login

Set these environment variables (see [Environment variables](#environment-variables)):

- `PUBLIC_TRAINER_APP_URL` and `PUBLIC_TRAINEE_APP_URL`: the Google Play listings.
- `PUBLIC_APP_LOGIN_URL`: the web login of the existing Trainer or Trainee application.

Each button appears only when its link is set. The `/apps/` page is built only when at least one of the three
links is set. An app without a link then shows "Coming soon" on that page.

### Hindi translations

- Interface text and page copy: `src/i18n/en.ts` and `src/i18n/hi.ts`. Both files must have the same
  keys; `npm run check` reports any key missing in Hindi.
- Content entries: add the `hi` value next to each `en` value.
- Organisation names (MEANT4SKILL Development Foundation, Tally, Google Play) stay in English.
- Legal pages are in English. To add a Hindi version, create `src/content/legal/hi/privacy.md` or
  `src/content/legal/hi/terms.md` with `locale: hi` in the front matter.

All Hindi text in this version was translated for the website and should be reviewed by a native
Hindi editor before launch.

### Legal pages

`src/content/legal/privacy.md` and `src/content/legal/terms.md` are drafts that describe how this
website works (static hosting, Tally forms, Cloudflare Web Analytics, click-to-load videos).
Have them reviewed by legal counsel and add the grievance contact before launch.

### Site photographs

The design works without photographs. To add them:

- Hero: put one photograph (at least 2400 px wide) in `src/assets/images/hero/` and write its alt text
  in `site-config.ts` under `photos.hero.alt`. It replaces the steps diagram.
- Introduction: put one photograph in `src/assets/images/overview/` and set `photos.overview.alt`.

### CSR Proposal Deck

Put the PDF in `public/documents/` and set `documents.csrProposalDeck` in `site-config.ts`, for example
`'/documents/meant4skill-csr-proposal-deck.pdf'`. The download button appears only when the file exists.

## Forms (Tally)

Five forms are embedded from Tally. Create each form in Tally (free plan), then copy its share link
(Share > Link, for example `https://tally.so/r/abc123`) into the matching environment variable.

| Form | Variable | Where it appears | Fields to create in Tally |
| --- | --- | --- | --- |
| Contact | `PUBLIC_TALLY_CONTACT_URL` | Contact page | Name, Email, Message |
| Collaboration enquiry | `PUBLIC_TALLY_PARTNERSHIP_URL` | Collaborations page | Organisation, Contact person, Email, Type of collaboration, Message |
| Research proposal | `PUBLIC_TALLY_RESEARCH_URL` | Research page | Name, Organisation, Email, Proposal title, Summary, attachment (optional) |
| Expression of interest | `PUBLIC_TALLY_CAREERS_URL` | Careers page | Name, Email, Area of interest, Experience, CV upload (optional) |
| Newsletter | `PUBLIC_TALLY_NEWSLETTER_URL` | Footer and Events (popup) | Email |

In Tally, mark the required fields as required and use the Email field type for email addresses.
Tally then handles validation and error messages. Write a short thank-you message in Tally as well.

The website listens for Tally's own events: it shows a loading state, a notice with a direct link if the
form loads slowly, and a confirmation when Tally reports a submission. Two optional hidden fields,
`language` and `page`, are passed to every form. Add hidden fields with those names in Tally to record them.

When a variable is not set, the page says the form is not available yet and gives the contact email. If there is
no email, it gives the phone number. The website never pretends to send a message.

## Environment variables

Copy `.env.example` to `.env` for local development. In production, set them in Cloudflare:
Workers & Pages > `udyam` > Settings > Build > Build variables and secrets. The other list, for runtime
variables, has no effect on a static website. All variables are optional and none is secret, because they
are built into public pages.

| Variable | Purpose |
| --- | --- |
| `SITE_URL` | Production address, for example `https://udyam.<your-subdomain>.workers.dev`. Set it before launch. Used for canonical URLs, the sitemap and social previews. |
| `PUBLIC_TALLY_CONTACT_URL` | Contact form share link. |
| `PUBLIC_TALLY_PARTNERSHIP_URL` | Collaboration enquiry form share link. |
| `PUBLIC_TALLY_RESEARCH_URL` | Research proposal form share link. |
| `PUBLIC_TALLY_CAREERS_URL` | Expression of interest form share link. |
| `PUBLIC_TALLY_NEWSLETTER_URL` | Newsletter form share link. |
| `PUBLIC_TRAINER_APP_URL` | Trainer App on Google Play. |
| `PUBLIC_TRAINEE_APP_URL` | Trainee App on Google Play. |
| `PUBLIC_APP_LOGIN_URL` | Web login of the existing application. |
| `PUBLIC_CF_WEB_ANALYTICS_TOKEN` | Only if Web Analytics is not enabled from the Cloudflare dashboard. |
| `PUBLIC_SHOW_EDITORIAL_NOTES` | `true` shows editorial notes. Use it for preview deployments only. |
| `PRODUCTION_BRANCH` | Used only on Cloudflare Pages. Not needed on Workers. |

Only `https://` links are accepted. Anything else is ignored and treated as not configured.
Changes take effect at the next build.

## Deploy to Cloudflare Workers

The GitHub repository `AbhinanditS/udyam` is connected to a Cloudflare Worker named `udyam` (Workers Builds).
Cloudflare builds and deploys each push.

`wrangler.jsonc` tells Cloudflare to publish the `dist` folder as static files. Do not delete it. Without it,
Cloudflare tries to configure the project by itself: it adds the Astro adapter for Cloudflare, which this static
website does not need, and the deployment fails.

### Build settings

Workers & Pages > `udyam` > Settings > Build:

| Setting | Value |
| --- | --- |
| Production branch | The default branch of the repository |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Preview command | `npx wrangler preview` |
| Root directory | leave empty |

The `name` in `wrangler.jsonc` must be the name of the Worker. If you rename the Worker, change both.
Cloudflare reads the Node.js version from `.node-version`.

### Set the address of the website

Add `SITE_URL` to the build variables with the real address, then start a new build. Until you do, the canonical
links, the sitemap, the social previews and the Contact page use the default in `src/data/organisation.ts` and
`astro.config.mjs`, which is not a real address of this website. If you add a custom domain, change `SITE_URL`.

### Previews

A push to the production branch deploys the live website. A push to another branch gets a preview address.
Cloudflare adds a `noindex` header to previews on `workers.dev`, so search engines do not list them.
To see which content is missing, use `npm run dev`, which shows the editorial notes.

### Check a deployment on your computer

```bash
npm run build
```

```bash
npx wrangler dev
```

The second command serves `dist` in the Cloudflare runtime, with the redirects, headers and "page not found" pages.

### Cloudflare Web Analytics

Enable Web Analytics for the website in the Cloudflare dashboard, or set `PUBLIC_CF_WEB_ANALYTICS_TOKEN`. Use one
method, not both, to avoid double counting. Cloudflare Web Analytics does not use cookies. No other analytics or
advertising tracker is included.

### Scheduled rebuilds

Expired events, announcements and vacancies disappear at the next build. To rebuild daily without
a code change, create a Deploy Hook (Workers & Pages > `udyam` > Settings > Builds > Deploy Hooks) and call it
on a schedule, for example from a scheduled GitHub Action or a Cloudflare Worker cron trigger.

### Headers and redirects

- `public/_headers` adds security headers and long-term caching for fingerprinted assets.
- `public/_redirects` sends `/en/...` to the English pages, `/testimonials/` to `/success-stories/` and
  `/favicon.ico` to the PNG icon.
- `dist/404.html` and `dist/hi/404.html` are the English and Hindi "page not found" pages.

## Brand, photography and design

### Temporary logo

The emblem (the "4" of MEANT4SKILL with a gold crossbar) and the wordmark are a temporary identity
created for this website. They are not the registered brand identity. To replace them:

- Edit `src/components/ui/Emblem.astro` and `src/components/ui/Logo.astro`.
- Replace `public/favicon.svg`, `public/favicon-32.png`, `public/apple-touch-icon.png`,
  `public/icon-192.png`, `public/icon-512.png` and `public/brand/meant4skill-emblem-512.png`.
- Replace the social preview image `public/og/meant4skill-og.png` (1200 x 630).

### Photography direction

Use licensed photographs of real MSDF programmes, with recorded consent of the people shown:
natural light, eye level, people shown as skilled participants at work, in training or running their
enterprises. Avoid staged poverty imagery, heavy filters and stock photographs presented as MSDF programmes.

### Design system

Tokens are in `src/styles/global.css`: a warm canvas, white cards with a light border and shadow,
deep navy for structure, gold reserved for impact figures and the main call to action, and green for
verified states. Text uses Lato with Noto Sans Devanagari for Hindi and IBM Plex Mono for labels.
Fonts are self-hosted from npm packages. Motion is limited to short, one-time reveals and counters,
and is switched off for visitors who prefer reduced motion.

## Content from the earlier brief

This website was first made for UdyamSetu Pvt. Ltd. The parts below come from that brief and are not in the
MSDF document, so they are hidden. Publish them only after MSDF confirms them. Delete them if they do not apply.

| Hidden content | Where it is |
| --- | --- |
| Six work areas: trainee onboarding and mentorship, digital tools, business mentoring, SHG capacity building, awards, competitive projects | `src/content/work-areas/` |
| Headline figures: trainers, beneficiaries and states | `src/data/statistics.ts` |
| Trainer App, Trainee App and Login | `src/pages/[...locale]/apps.astro`, environment variables |
| Three events | `src/content/events/` |

## Content still needed

| Item | Where it goes |
| --- | --- |
| Official logo | `Emblem.astro`, `Logo.astro`, icons in `public/` |
| Office email address and map coordinates | `src/data/site-config.ts` |
| Official social media accounts | `src/data/social-links.ts` |
| Tally forms (five) | Environment variables |
| Photographs of the two directors and three advisors (one supplied photograph is only 234 x 175 pixels) | `src/content/leadership/` |
| Check of the focus items in each work area, which are short descriptions written from the MSDF list of activities | `src/content/work-areas/` |
| Institutional milestones | `src/content/about/story.yaml` |
| Confirmed headline figures | `src/data/statistics.ts` |
| Verified dashboard indicators and state-level data | `src/data/statistics.ts`, `src/data/india-states.ts` |
| Event dates and confirmations | `src/content/events/` |
| Approved success stories with consent | `src/content/testimonials/` |
| Verified partners and logo permissions | `src/content/partners/` |
| Publications, reports and the CSR Proposal Deck (PDF) | `public/documents/`, `src/content/publications/` |
| Photographs with consent | `src/assets/images/`, gallery |
| Hindi review by a native editor | `src/i18n/hi.ts`, content files |
| Legal review of the privacy policy and terms | `src/content/legal/` |

## Known limitations

- The interactive India map is deferred. The Impact page has a state and union territory selector
  and a full table that read `src/data/india-states.ts`. A map component can use the same file later.
- Time-based content (events, announcements, vacancies) updates only when the site is rebuilt.
- Tally forms load from tally.so. Visitors who block third-party frames see a link to open the form directly.
- The site has no search, because the content volume does not need it yet.
