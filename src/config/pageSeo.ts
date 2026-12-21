/** Unique search titles, descriptions (150 chars max), and visible headings by route. */
export interface PageSeoEntry {
  title: string;
  description: string;
  h1: string;
  h2?: string;
}

export const META_DESC_MAX = 150;

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'Bodycam Cheats | ESP, Aim Assist & Utilities',
    description:
      'Reissad added Easy Anti-Cheat in Bodycam v0.9 multiplayer. Compare ESP and aim tools, check loader status after patches, then buy Lite or Pro.',
    h1: 'Bodycam Cheats',
    h2: 'EAC multiplayer-aware modules',
  },
  '/products/bodycam-cheats/': {
    title: 'Buy Bodycam Cheats | ESP, Aim & Utilities',
    description: 'Compare Bodycam cheat tiers, ESP, aim features and utilities. Review current status and product details before choosing access for PC.',
    h1: 'Buy Bodycam Cheats', h2: 'ESP, Aim Features & Utilities',
  },
  '/products/bodycam-cheats/lite/': {
    title: 'Bodycam ESP Cheats for PC | Lite Features',
    description: 'See what Bodycam Lite includes, from player ESP and map markers to display options. Check compatibility and status before checkout.',
    h1: 'Bodycam ESP Cheats for PC',
  },
  '/products/bodycam-cheats/pro/': {
    title: 'Bodycam Pro Cheats | Aim Assist & ESP',
    description: 'Compare Bodycam Pro aim assistance, ESP and tuning options. Review setup details and current loader status before choosing a tier.',
    h1: 'Bodycam Pro Cheats: Aim Assist & ESP',
  },
  '/products/bodycam-cheats/unlock-all/': {
    title: 'Bodycam Skin Changer | Local Preview',
    description: 'Learn how the Bodycam skin preview works, what appears only on your PC, and how it differs from permanent game inventory items.',
    h1: 'Bodycam Skin Changer',
  },
  '/products/bodycam-cheats/hwid-spoofer/': {
    title: 'Bodycam HWID Spoofer | Hardware Ban Help',
    description: 'Understand Bodycam HWID restrictions, setup requirements and recovery options. Check whether your issue is device or account related.',
    h1: 'Bodycam HWID Spoofer for Hardware Bans',
  },
  '/products/bodycam-cheats/ugc/': {
    title: 'Bodycam Ban Appeal | UGC Recovery Tools',
    description: 'Organize Bodycam appeal notes, evidence and timelines. See what UGC recovery tools can help with and what they cannot guarantee.',
    h1: 'Bodycam Ban Appeal & Account Recovery',
  },
  '/products/bodycam-cheats/utilities/': {
    title: 'Bodycam Utilities | 1PC Software vs Cloud DMA',
    description:
      'Compare Bodycam HWID spoofer, UGC appeals, and Cloud DMA. Decide 1PC vs second-PC setup, check EAC status, then checkout the utility you need.',
    h1: 'Bodycam Cheat Utilities: Spoofer & Recovery',
  },
  '/products/bodycam-cheats/details/': {
    title: 'Bodycam Cheats Pricing | Tiers & Delivery',
    description: 'Review Bodycam cheat tiers, delivery steps and checkout details. Compare Lite and Pro features and check current status before buying.',
    h1: 'Bodycam Cheats Pricing & Checkout', h2: 'Modules included & secure delivery',
  },
  '/blog/': {
    title: 'Bodycam Cheats Guides | Setup & Updates',
    description: 'Read Bodycam guides on ESP, setup, updates, settings and troubleshooting. Find practical answers before choosing a product or changing your setup.',
    h1: 'Bodycam Cheats Guides', h2: 'Features, Setup & Updates',
  },
  '/forum/': {
    title: 'Bodycam Cheats Forum | Community Help',
    description: 'Browse Bodycam discussions about setup, ESP, product tiers and updates, with links to detailed guides and support resources.',
    h1: 'Bodycam Cheat Forum', h2: 'Community Discussions & Support',
  },
  '/reviews/': {
    title: 'Bodycam Cheats Reviews | Buyer Feedback',
    description: 'Read buyer feedback about Bodycam product setup, features, updates and support. Browse reviews by product or star rating.',
    h1: 'Bodycam Cheats Reviews', h2: 'Verified buyer ratings',
  },
  '/faq/': {
    title: 'Bodycam Cheats FAQ | Setup & Recovery',
    description: 'Get answers about Bodycam product tiers, setup, loader status, account restrictions, recovery tools, checkout and delivery.',
    h1: 'Bodycam Cheats FAQ', h2: 'Setup, loader & recovery',
  },
  '/terms/': {
    title: 'Bodycam Cheats Terms of Sale',
    description: 'Review the terms for Bodycam product licenses, digital delivery, refunds and acceptable use before placing an order.',
    h1: 'Bodycam Cheats Terms of Sale',
  },
  '/about/': {
    title: 'About buybodycamcheats.net | Bodycam Cheats',
    description: 'Learn about BuyBodycamCheats.org, our Bodycam product guides, status updates, support channels and editorial approach.',
    h1: 'About Buy Bodycam Cheats',
  },
  '/status/': {
    title: 'Bodycam Cheat Status | Loader Updates',
    description: 'Check current Bodycam loader and product status before checkout or launch. See whether supported features are online, updating or offline.',
    h1: 'Bodycam Cheats Loader Status',
  },
  '/support/': {
    title: 'Bodycam Cheat Support | Setup & Checkout',
    description: 'Get help with Bodycam setup, loader access, checkout and troubleshooting. Find the right support route and details for your request.',
    h1: 'Bodycam Cheats Support & Setup Help', h2: 'Loader & checkout help',
  },
  '/privacy/': {
    title: 'Privacy Policy | BuyBodycamCheats.org',
    description: 'Read how BuyBodycamCheats.org handles site analytics, support requests and information related to checkout partners.',
    h1: 'Privacy Policy',
  },
  '/404/': {
    title: 'Page Not Found | Bodycam Cheats',
    description: 'This page could not be found. Visit Bodycam product details, setup guides, current status or support.',
    h1: 'Page not found',
  },
};

export function normalizeSeoPath(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  return PAGE_SEO[normalizeSeoPath(pathname)];
}

export function getPageH1(pathname: string): string | undefined {
  return getPageSeoEntry(pathname)?.h1;
}

export function getPageH2(pathname: string): string | undefined {
  return getPageSeoEntry(pathname)?.h2;
}
