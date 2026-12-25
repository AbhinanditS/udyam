/**
 * Contact details and optional services. A value that is empty is not shown on the website.
 * The organisation name is in src/data/organisation.ts.
 */
import { PUBLIC_CF_WEB_ANALYTICS_TOKEN, PUBLIC_SHOW_EDITORIAL_NOTES, PUBLIC_TALLY_CONTACT_URL } from 'astro:env/client';
import type { LocalizedText } from '@/i18n';
import { httpsUrl } from '@/utils/urls';

export const siteConfig = {
  contact: {
    /** A line break starts a new line on the Contact page. */
    address: {
      en: 'KA-442, Sector 12,\nPratap Vihar, Ghaziabad,\nUttar Pradesh 201009',
      hi: 'केए-442, सेक्टर 12,\nप्रताप विहार, ग़ाज़ियाबाद,\nउत्तर प्रदेश 201009',
    } satisfies LocalizedText,
    /** Not supplied yet. */
    email: '',
    phone: '+91 93132 63766',
    /** Office coordinates. The map shows only when both are set. */
    map: {
      latitude: undefined as number | undefined,
      longitude: undefined as number | undefined,
      zoom: 16,
    },
  },

  /** Share link of a Tally form, for example https://tally.so/r/abc123. Without it, no form shows. */
  contactForm: httpsUrl(PUBLIC_TALLY_CONTACT_URL),

  /** Alt text for the optional photograph in src/assets/images/hero/. */
  heroPhotoAlt: { en: '', hi: '' } satisfies LocalizedText,

  /** Only needed when Web Analytics is not enabled from the Cloudflare dashboard. */
  analyticsToken: (PUBLIC_CF_WEB_ANALYTICS_TOKEN ?? '').trim(),

  /** Notes about missing content. Always on in local development. */
  showEditorialNotes: import.meta.env.DEV || PUBLIC_SHOW_EDITORIAL_NOTES === true,
};
