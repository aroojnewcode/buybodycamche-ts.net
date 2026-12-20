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
  highlight?: boolean;
}

export const PRODUCT_MODULE_FEATURE_CARDS: ProductModuleFeatureCard[] = [
  {
    id: 'combat',
    title: 'Combat & Aim',
    icon: 'stepCrosshair',
    highlight: true,
    features: [
      { title: 'Recoil Control', desc: 'Improve weapon handling with steadier recoil patterns and more consistent aim.' },
      { title: 'Aim Assistance', desc: 'Support smoother target tracking and better aiming consistency during firefights.' },
      { title: 'Weapon Handling', desc: 'Improve responsiveness when switching weapons, aiming, and engaging opponents.' },
      { title: 'Movement & Timing', desc: 'Keep movement responsive while maintaining control during close-range encounters.' },
    ],
  },
  {
    id: 'vision',
    title: 'Vision & ESP',
    icon: 'eye',
    features: [
      { title: 'Player Awareness', desc: 'Clear player indicators with distance information for better battlefield awareness.' },
      { title: 'Team Identification', desc: 'Distinguish teammates from opponents to reduce confusion during intense matches.' },
      { title: 'Distance Indicators', desc: 'Quickly understand engagement distances across different combat areas.' },
      { title: 'Visual Clarity', desc: 'Maintain clear battlefield visibility in dark interiors, outdoor areas, and low-light environments.' },
    ],
  },
  {
    id: 'intel',
    title: 'Tactical & Map Intel',
    icon: 'mapOverlay',
    features: [
      { title: 'Map Awareness', desc: 'Understand key locations, routes, and important areas across each map.' },
      { title: 'Enemy Activity', desc: 'Stay informed about nearby combat activity and changing battlefield situations.' },
      { title: 'Positioning Insights', desc: 'Identify useful cover positions, sightlines, and tactical routes.' },
      { title: 'Threat Awareness', desc: 'Recognize high-risk areas and adjust your approach during matches.' },
    ],
  },
  {
    id: 'performance',
    title: 'Performance & Recovery',
    icon: 'toolkitSpoofers',
    features: [
      { title: 'Game Stability', desc: 'Keep gameplay smooth and reduce unnecessary interruptions.' },
      { title: 'Settings Optimization', desc: 'Find suitable graphics and performance settings for your PC.' },
      { title: 'Crash Recovery', desc: 'Troubleshooting guidance for common launch errors and unexpected crashes.' },
      { title: 'Update Compatibility', desc: 'Keep track of game updates and compatibility information.' },
    ],
  },
  {
    id: 'configs',
    title: 'Configs & Launcher',
    icon: 'settings',
    features: [
      { title: 'Cloud Configs', desc: 'Save your preferred settings and access them across supported devices.' },
      { title: 'Graphics Presets', desc: 'Use balanced settings for visual clarity and smooth performance.' },
      { title: 'Control Profiles', desc: 'Organize sensitivity, keybinds, and control preferences.' },
      { title: 'Launcher Updates', desc: 'Keep launcher information and compatibility details up to date.' },
    ],
  },
  {
    id: 'qol',
    title: 'Quality of Life',
    icon: 'toolkitQol',
    features: [
      { title: 'Visual Settings', desc: 'Adjust graphics and display options for a clearer gameplay experience.' },
      { title: 'Warmup Practice', desc: 'Use short aim and movement drills before entering a match.' },
      { title: 'Alt-Tab Stability', desc: 'Improve your setup for switching between Bodycam, Discord, and other apps.' },
      { title: 'Clean HUD Setup', desc: 'Organize display settings for a less cluttered gameplay experience.' },
    ],
  },
];
