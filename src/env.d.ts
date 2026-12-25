/// <reference types="astro/client" />

/** True for Cloudflare Pages builds of branches other than the production branch. */
declare const __PREVIEW_BUILD__: boolean;

/** True when SITE_URL is set, so the real address of the website is known. */
declare const __HAS_SITE_URL__: boolean;
