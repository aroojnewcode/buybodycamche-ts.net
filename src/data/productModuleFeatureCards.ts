import type { IconName } from '../components/icons/types';

export interface ProductModuleFeature {
  title: string;
  desc: string;
}

export interface ProductModuleFeatureCard {
  id: string;
  title: string;
  icon: IconName;
  features: ProductModuleFeature[];
  /** First card gets accent top edge like reference */
  highlight?: boolean;
}

export const PRODUCT_MODULE_FEATURE_CARDS: ProductModuleFeatureCard[] = [
  {
    id: 'combat',
    title: 'Combat & bite',
    icon: 'stepCrosshair',
    highlight: true,
    features: [
      {
        title: 'Humanized soft bite',
        desc: 'Light pull on carnivore bites and ambush commits so motion stays believable on Evrima.',
      },
      {
        title: 'Trigger discipline',
        desc: 'Commits only when range and angle are valid—fewer empty bites in dense bush fights.',
      },
      {
        title: 'Stamina & timing',
        desc: 'Helpers for stamina reads and finish windows so you do not overextend mid-chase.',
      },
      {
        title: 'Silent vs commit modes',
        desc: 'Keep motion soft for long sessions or tighten response when you need a fast takedown.',
      },
    ],
  },
  {
    id: 'vision',
    title: 'Vision & ESP',
    icon: 'eye',
    features: [
      {
        title: 'Player & dino ESP',
        desc: 'Threat, prey, and pack tags with distance through foliage, fog, and night maps.',
      },
      {
        title: 'Growth & herd radar',
        desc: 'See juveniles, sub-adults, and stacked groups before you walk into a deathball.',
      },
      {
        title: 'Water & carcass timers',
        desc: 'Pond and feed markers with refresh cues so thirst and hunger do not surprise you.',
      },
      {
        title: 'Nest pressure alerts',
        desc: 'Heads-up when traffic spikes near contested grow zones or choke paths.',
      },
    ],
  },
  {
    id: 'intel',
    title: 'Grow & territory intel',
    icon: 'mapOverlay',
    features: [
      {
        title: 'Nest & zone progress',
        desc: 'Territory and high-traffic grow areas without staring at the map every minute.',
      },
      {
        title: 'Trade & killfeed hints',
        desc: 'Optional on-screen cues when fights or retreats swing near your position.',
      },
      {
        title: 'Spawn & path overlay',
        desc: 'Light lines for flanks, water runs, and safe exits on unfamiliar servers.',
      },
      {
        title: 'Apex pressure warnings',
        desc: 'Highlights when a fresh apex or pack stack is likely to cross your lane.',
      },
    ],
  },
  {
    id: 'spoofer',
    title: 'Spoofers & recovery',
    icon: 'toolkitSpoofers',
    features: [
      {
        title: 'HWID spoofer',
        desc: 'One-click hardware refresh when you need a clean footprint after a ban wave.',
      },
      {
        title: 'UGC appeals',
        desc: 'Guides and utilities bundled for appeal workflows—know what to run before you ticket.',
      },
      {
        title: 'Cloud DMA path',
        desc: 'Optional external path for buyers who want hardware isolation off the game PC.',
      },
      {
        title: 'Status-first buying',
        desc: 'Loader and EAC notes on the hub so you know what is live before checkout.',
      },
    ],
  },
  {
    id: 'configs',
    title: 'Configs & loader',
    icon: 'settings',
    features: [
      {
        title: 'Cloud configs',
        desc: 'Save layouts once and pull them on whichever PC you play on tonight.',
      },
      {
        title: 'Dino-specific presets',
        desc: 'Starter ESP and assist bundles tuned for carnivore, herbivore, and hybrid play.',
      },
      {
        title: 'Loader & portal updates',
        desc: 'Builds refresh after Evrima patches and EAC bumps—less downtime post-update.',
      },
      {
        title: 'Session fingerprint limits',
        desc: 'Plain-language guidance on HWID moves and seat limits so keys stay valid.',
      },
    ],
  },
  {
    id: 'qol',
    title: 'Quality of life',
    icon: 'toolkitQol',
    features: [
      {
        title: 'Skin preview',
        desc: 'Check cosmetics locally before you lock a look in-game or on stream.',
      },
      {
        title: 'Warmup drills',
        desc: 'Short overlay routines to wake up tracking before you spawn on a fresh dino.',
      },
      {
        title: 'Alt-tab & session stability',
        desc: 'Multi-monitor hops between Discord, guides, and The Isle without fragile focus.',
      },
      {
        title: 'Low-UI clutter mode',
        desc: 'Trim ESP noise when you want awareness without a crowded HUD.',
      },
    ],
  },
];