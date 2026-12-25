/**
 * The name of the organisation, in one place.
 *
 * The interface text (src/i18n), logo, footer, contact page and structured data read these values.
 * Content files in src/content/ and public/site.webmanifest write the name in full, because they
 * cannot import it. Names stay in English in every language.
 */
const shortName = 'MEANT4SKILL';
const suffix = 'Development Foundation';

export const organisation = {
  /** Shown as the main word of the logo, and in running text after the first mention. */
  shortName,
  /** Second line of the logo. */
  suffix,
  /** Registered name. */
  fullName: `${shortName} ${suffix}`,
  abbreviation: 'MSDF',
  /** Year of establishment, used in structured data. */
  foundingYear: '2014',
  /** Production address until SITE_URL is set. Keep it the same as the default in astro.config.mjs. */
  defaultSiteUrl: 'https://meant4skill.pages.dev',
} as const;
