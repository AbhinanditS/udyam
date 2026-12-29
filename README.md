# MEANT4SKILL Development Foundation website

The website of MEANT4SKILL Development Foundation (MSDF), in English and Hindi.
It is a static site made with Astro and Tailwind CSS. Cloudflare Workers hosts it at https://udyam.abhinanditsingh.workers.dev.

## Pages

The site has the six tabs from the content document of the foundation, plus the two legal pages and the photo credits.

| Page | Address | Where to edit it |
| --- | --- | --- |
| Home | `/` | `src/i18n/en.ts` and `hi.ts`, section `home` |
| About Us | `/about/` | `src/i18n/`, section `about`, and `src/content/leadership/` |
| Success Stories | `/success-stories/` | `src/content/stories/` |
| Gallery | `/gallery/` | `src/content/gallery/` |
| News and Publications | `/news-publications/` | `src/content/news/` and `src/content/publications/` |
| Contact Us | `/contact/` | `src/data/site-config.ts` |
| Terms, Privacy | `/terms/`, `/privacy/` | `src/content/legal/` |
| Photo Credits | `/photo-credits/` | `src/data/photos.ts` |

Hindi pages have the same address with `/hi` in front. If a Hindi text is missing, the page shows the English text.

## Run the site on your computer

You need Node.js 22.23.4 or later.

```bash
npm install
```

```bash
npm run dev
```

The site opens at http://localhost:4321. Run all checks before you push:

```bash
npm run verify
```

## Add content

Each folder in `src/content/` has an example file. Copy it, rename it, fill it in and change its `status`.
Put photographs next to the file. The build stops with a clear message when a public entry is not complete.

| Content | It shows when |
| --- | --- |
| Director or advisor | `status: published` |
| Success story | `status: approved`, `consent: true`, `illustrative: false` and a quotation |
| Photograph or video | `status: published` and `consentConfirmed: true` |
| News | `status: published`, with a link or a PDF |
| Publication | `status: published`, with a PDF in `public/documents/` |

- Contact details: `src/data/site-config.ts`.
- Social media links: `src/data/social-links.ts`. A platform without a link does not show.
- Name of the foundation: `src/data/organisation.ts`. The legal pages, one biography and
  `public/site.webmanifest` also have the name in their text.
- Photographs of the page designs: `src/data/photos.ts` and `src/assets/images/photos/`. The current photographs
  are from Wikimedia Commons. The captions show only the subject and the place. The licences require a credit to each
  photographer, so the Photo Credits page shows these. The page reads `photos.ts`. Do not remove it or its link.
- Carousel of the home page: `heroPhotos`, at the end of `src/data/photos.ts`. A blue panel covers the lower left of each
  photograph on wide screens, so use photographs with the subject on the right, 2400 pixels wide if possible.
- Logo: `public/brand/msdf-logo.svg`, a vector copy of the supplied image. The icons in `public/` and the social image
  in `public/og/` use the same artwork.

## Design

- The colours are at the top of `src/styles/global.css`. Blue `#0096d1`, orange `#f38221` and green `#a4ce3a` are from
  the logo. Text and dark surfaces use deeper shades of the blue, because the logo blue is too light for text on white.
- The facts below the home page photograph are in `src/i18n/`, section `home.facts`. The icons of the seven areas of
  work are in `src/pages/[...locale]/index.astro`, in the same order as the list.
- The typeface (Noto Sans), the header and the blue footer follow the
  [Digital Brand Identity Manual](https://stqc.gov.in/sites/default/files/2025-06/DBIM%20Manual%20V%203.0.pdf) of the
  Government of India.
- Do not add the State Emblem of India, the Skill India logo or photographs of ministers. The foundation is not a
  government body, and the law restricts the use of the emblem.

## Settings

Set these in Cloudflare: Workers & Pages > `udyam` > Settings > Build > Build variables and secrets.
For local work, copy `.env.example` to `.env`. All are optional and none is secret.

| Variable | Purpose |
| --- | --- |
| `SITE_URL` | Only if the website gets its own domain, for example `https://www.example.org`. The default is `https://udyam.abhinanditsingh.workers.dev`. |
| `PUBLIC_TALLY_CONTACT_URL` | Share link of a Tally form. The Contact page then shows a message form. |
| `PUBLIC_CF_WEB_ANALYTICS_TOKEN` | Only if Web Analytics is not enabled in the Cloudflare dashboard. |
| `PUBLIC_SHOW_EDITORIAL_NOTES` | `true` shows notes about missing content. They always show with `npm run dev`. |

## Deployment

The repository is connected to the Cloudflare Worker `udyam`. A push to the default branch deploys the live website.
`wrangler.jsonc` tells Cloudflare to publish the `dist` folder. Do not delete it, because the deployment fails without it.

| Build setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Preview command | `npx wrangler preview` |

`public/_redirects` sends the addresses of the earlier, larger website to the new pages.

## Still needed from the foundation

- Email address
- Original vector file of the logo, if the designer has it
- Photographs of the programmes, to replace the photographs of the page designs
- Photographs of the directors and advisors, 480 x 480 pixels or larger. The cards show initials until then.
- Success stories, gallery photographs, news and publications
- Review of the Hindi text by a native editor
- Legal review of the terms and the privacy policy
