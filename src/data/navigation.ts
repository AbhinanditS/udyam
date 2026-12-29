/** Every page, without the language prefix. Hindi pages add /hi in front. */
export const routes = {
  home: '/',
  about: '/about/',
  stories: '/success-stories/',
  gallery: '/gallery/',
  news: '/news-publications/',
  contact: '/contact/',
  terms: '/terms/',
  privacy: '/privacy/',
  credits: '/photo-credits/',
} as const;

export type RouteKey = keyof typeof routes;

/** The six tabs of the main menu, in order. The labels are in src/i18n under nav. */
export const mainNav = ['home', 'about', 'stories', 'gallery', 'news', 'contact'] as const satisfies RouteKey[];

export const legalNav = ['terms', 'privacy', 'credits'] as const satisfies RouteKey[];
