export const SITE_DOMAIN = 'buybodycamcheats.net';
/** Canonical HTTPS origin for sitemaps, IndexNow, and Search Console */
export const SITE_URL = `https://${SITE_DOMAIN}`;
export const CANONICAL_SITE_ORIGIN = SITE_URL;
/** Site mark (favicon + footer). Regenerate: npm run brand:logos */
export const SITE_LOGO = '/images/bodycam-logo-transparent.png';
/** Navbar corner mark */
export const SITE_MARK_IMAGE = '/images/bodycam-logo-transparent.png';
/** Forum sidebar mark */
export const FORUM_LOGO = '/images/bodycam-logo-transparent.png';
export const PRODUCT_BASE = '/products/bodycam-cheats/';
export const TITLE_PREFIX = 'Bodycam Cheats';
export const SUPPORT_EMAIL = `support@${SITE_DOMAIN}`;
/** Discord invite for support tickets. Override with PUBLIC_DISCORD_URL. */
export const DISCORD_URL =
  (typeof import.meta !== 'undefined' && (import.meta.env.PUBLIC_DISCORD_URL as string | undefined)?.trim()) ||
  'https://discord.gg/Vu85F8auQS';
