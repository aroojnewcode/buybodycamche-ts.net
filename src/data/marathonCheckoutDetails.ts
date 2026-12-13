export interface CheckoutFeatureRow {
  title: string;
  description: string;
}

export const marathonCheckoutIncludedFeatures: CheckoutFeatureRow[] = [
  {
    title: 'Marathon soft aim',
    description:
      'Humanized smoothing, FOV limits, and target select for Steel Path, sorties, and open-world tiles—tune presets in the portal instead of snapping.',
  },
  {
    title: 'Enemy ESP & wallhack overlays',
    description:
      'Boxes, health readouts, distance, and role markers on Grineer, Corpus, and Sentient spawns so you see threats before they stack.',
  },
  {
    title: 'Loot & resource ESP',
    description:
      'Containers, pickups, and mission objects highlighted for relic farms, void traces, and resource routes without tabbing out.',
  },
  {
    title: 'Map overlay & radar',
    description:
      'Zoomable map layer with distance rings and entity tracking—pairs with on-screen ESP when tiles get crowded.',
  },
  {
    title: 'Steel Path, sorties & open world',
    description:
      'Modules tuned for PvE grinds on Windows PC (Steam on Windows PC). Lite is awareness-only; Pro adds combat assist.',
  },
  {
    title: 'HWID spoofer + cleaner (separate checkout)',
    description:
      'Rotate hardware fingerprints and refresh traces after flags—buy only when you need recovery, not bundled with Lite/Pro.',
  },
  {
    title: 'Live status + Discord support',
    description:
      'Check buymarathoncheats.com/status before you inject. Staff answer loader, portal, and preset tickets with order ID and Windows build.',
  },
];

export const marathonCheckoutDeliverySteps = [
  'Confirm current loader status on the live status page.',
  'Start the loader only when your tier shows Online—not Updating or Offline.',
  'Checkout on buymarathoncheats.com for instant portal delivery worldwide (digital license, no physical shipment).',
];