export const SITE_DOMAIN = 'cheats-isle.net';
/** Canonical HTTPS origin for sitemaps, IndexNow, and Search Console */
export const SITE_URL = `https://${SITE_DOMAIN}`;
export const CANONICAL_SITE_ORIGIN = SITE_URL;
/** Site mark (favicon + footer). Regenerate: npm run brand:logos */
export const SITE_LOGO = '/logo.svg';
/** Navbar corner mark */
export const SITE_MARK_IMAGE = '/favicon-192.png';
/** Forum sidebar mark */
export const FORUM_LOGO = '/favicon-192.png';
export const PRODUCT_BASE = '/products/the-isle-cheats/';
export const TITLE_PREFIX = 'The Isle Cheats';
export const SUPPORT_EMAIL = `support@${SITE_DOMAIN}`;
/** Discord invite for support tickets. Override with PUBLIC_DISCORD_URL. */
export const DISCORD_URL =
  (typeof import.meta !== 'undefined' && (import.meta.env.PUBLIC_DISCORD_URL as string | undefined)?.trim()) ||
  'https://discord.gg/Vu85F8auQS';