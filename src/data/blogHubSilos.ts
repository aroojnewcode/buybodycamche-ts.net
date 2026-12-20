/** Topic hubs on /blog/ — one primary link per silo (no duplicate hrefs). */
export interface BlogHubSilo {
  id: string;
  title: string;
  links: { href: string; label: string }[];
}

export const BLOG_HUB_SILOS: BlogHubSilo[] = [
  {
    id: 'buy',
    title: 'Buy & checkout',
    links: [
      { href: '/blog/buy-guide/', label: 'Subscription worth it?' },
      { href: '/blog/lite-vs-pro/', label: 'Lite vs Pro' },
      { href: '/products/bodycam-cheats/', label: 'Products hub' },
      { href: '/status/', label: 'Loader status' },
      { href: '/blog/use-codes/', label: 'After checkout setup' },
    ],
  },
  {
    id: 'combat',
    title: 'ESP, aim & map',
    links: [
      { href: '/blog/esp/', label: 'ESP guide' },
      { href: '/blog/aimbot/', label: 'Soft aim' },
      { href: '/blog/bodycam-combat-assist-esp-explained/', label: 'Aim + ESP overview' },
      { href: '/blog/map-overlay/', label: 'Map overlay' },
      { href: '/products/bodycam-cheats/lite/', label: 'Buy Lite ESP' },
      { href: '/products/bodycam-cheats/pro/', label: 'Buy Pro' },
    ],
  },
  {
    id: 'safety',
    title: 'Safety & anti-cheat',
    links: [
      { href: '/blog/are-bodycam-cheats-safe/', label: 'Ban risk before buy' },
      { href: '/status/', label: 'status page' },
      { href: '/blog/patch-day/', label: 'Patch day' },
      { href: '/blog/eac-error/', label: 'anti-cheat errors' },
    ],
  },
  {
    id: 'recovery',
    title: 'HWID & accounts',
    links: [
      { href: '/blog/hwid/', label: 'HWID guide' },
      { href: '/products/bodycam-cheats/hwid-spoofer/', label: 'HWID spoofer' },
      { href: '/products/bodycam-cheats/ugc/', label: 'UGC appeals' },
      { href: '/blog/bodycam-accounts/', label: 'Accounts after ban' },
    ],
  },
];
