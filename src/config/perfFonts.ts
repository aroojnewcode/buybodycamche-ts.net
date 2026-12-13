/** Build-time URLs for critical self-hosted WOFF2 (font preload in BaseLayout). */
import manrope400 from '@fontsource/manrope/files/manrope-latin-400-normal.woff2?url';
import rajdhani700 from '@fontsource/rajdhani/files/rajdhani-latin-700-normal.woff2?url';

/** Two preloads only — body + heading; other weights load from CSS without blocking parse. */
export const CRITICAL_FONT_PRELOADS = [
  { href: manrope400, type: 'font/woff2' },
  { href: rajdhani700, type: 'font/woff2' },
] as const;