/**
 * Live product status — operators flip levels after loader checks.
 * Build date refreshes on each deploy; the status page also shows client "checked just now".
 */

export type StatusLevel = 'online' | 'updating' | 'offline';

export interface StatusProductLine {
  id: string;
  name: string;
  status: StatusLevel;
  detail: string;
  href: string;
}

export const STATUS_LABEL: Record<StatusLevel, string> = {
  online: 'Online',
  updating: 'Updating',
  offline: 'Offline',
};

/** Overall store health shown on /status/ and the hero pill when online. */
export const LIVE_STATUS_OVERALL: StatusLevel = 'online';

export const LIVE_STATUS_HEADLINE =
  'Loader and portal are online for the current Steam on Windows PC Marathon build.';

export const LIVE_STATUS_PRODUCTS: StatusProductLine[] = [
  {
    id: 'lite',
    name: 'Marathon Lite',
    status: 'online',
    detail: 'Player ESP, map overlay, FOV',
    href: '/products/marathon-cheats/lite/',
  },
  {
    id: 'pro',
    name: 'Marathon Pro',
    status: 'online',
    detail: 'Soft aim + full Lite stack',
    href: '/products/marathon-cheats/pro/',
  },
  {
    id: 'skin',
    name: 'Skin Changer',
    status: 'online',
    detail: 'Local cosmetic preview',
    href: '/products/marathon-cheats/unlock-all/',
  },
  {
    id: 'hwid',
    name: 'HWID Spoofer',
    status: 'online',
    detail: 'Spoof workflow + portal guide',
    href: '/products/marathon-cheats/hwid-spoofer/',
  },
  {
    id: 'ugc',
    name: 'UGC recovery',
    status: 'online',
    detail: 'Appeal workspace tools',
    href: '/products/marathon-cheats/ugc/',
  },
  {
    id: 'cloud-dma',
    name: 'Cloud DMA',
    status: 'online',
    detail: 'External routing add-on — see utilities hub',
    href: '/products/marathon-cheats/utilities/',
  },
];

/** Blog editorial freshness — bump when guides are re-checked. */
export const STATUS_VERIFIED_ISO = '2026-12-13';

/** Shown as “published” stamp on the status page (updates each build). */
export function getStatusBuildStamp(): string {
  const now = new Date();
  return now.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}