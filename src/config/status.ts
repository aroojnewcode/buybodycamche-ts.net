/**
 * Product availability is maintained manually. Do not imply a live check.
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
  updating: 'Check with support',
  offline: 'Offline',
};

/** Overall store health shown on /status/ and the operator pill when online. */
export const LIVE_STATUS_OVERALL: StatusLevel = 'updating';

export const LIVE_STATUS_HEADLINE =
  'Confirm current Bodycam compatibility and availability with support before purchase.';

export const LIVE_STATUS_PRODUCTS: StatusProductLine[] = [
  {
    id: 'lite',
    name: 'bodycam Lite',
    status: 'updating',
    detail: 'Player ESP, map overlay, FOV',
    href: '/products/bodycam-cheats/lite/',
  },
  {
    id: 'pro',
    name: 'bodycam Pro',
    status: 'updating',
    detail: 'Soft aim + full Lite stack',
    href: '/products/bodycam-cheats/pro/',
  },
  {
    id: 'skin',
    name: 'Skin Changer',
    status: 'updating',
    detail: 'Local cosmetic preview',
    href: '/products/bodycam-cheats/unlock-all/',
  },
  {
    id: 'hwid',
    name: 'HWID Spoofer',
    status: 'updating',
    detail: 'Spoof workflow + portal guide',
    href: '/products/bodycam-cheats/hwid-spoofer/',
  },
  {
    id: 'ugc',
    name: 'UGC recovery',
    status: 'updating',
    detail: 'Appeal workspace tools',
    href: '/products/bodycam-cheats/ugc/',
  },
  {
    id: 'cloud-dma',
    name: 'Cloud DMA',
    status: 'updating',
    detail: 'External routing add-on — see utilities hub',
    href: '/products/bodycam-cheats/utilities/',
  },
];
