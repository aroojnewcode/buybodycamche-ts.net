import { t } from "../i18n";
import { checkoutForSlug, checkoutPath } from "../config/checkout";
import type { IconName } from "../components/icons/types";
import { gameplayImages } from "./gameplayImages";
export interface ProductSlide {
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}
export interface ProductOverview {
  title: string;
  paragraphs: string[];
}
export interface AcquisitionStep {
  num: string;
  title: string;
  desc: string;
}
export interface ProductAcquisition {
  title: string;
  steps: AcquisitionStep[];
}
export interface SystemRequirement {
  icon: IconName;
  text: string;
}
export interface ProductPage {
  slug: string;
  kind: "tier" | "utility";
  badge: string;
  category?: string;
  tier?: string;
  name: string;
  title: string;
  subtitle: string;
  desc: string;
  features: string[];
  more: number;
  variant?: "essential" | "popular" | "limited";
  buyUrl: string;
  images: ProductSlide[];
  overview: ProductOverview;
  acquisition: ProductAcquisition;
  goodToKnow: string;
  limitations: string;
  fullFeatures: string[];
  systemRequirements: SystemRequirement[];
  about?: { type: "h2" | "p"; text: string }[];
  body: { type: "h2" | "p"; text: string }[];
  relatedBlogSlugs: string[];
}
/** Guides paired with each product detail page */ export const productRelatedBlogSlugs: Record<
  string,
  string[]
> = {
  lite: ["esp", "mapOverlay", "loot", "vehicles", "lite-vs-pro"],
  pro: ["aimbot", "roles", "recoil", "bones", "fov"],
  elite: ["features", "mapOverlay", "cameras", "steam", "elite"],
  "hwid-spoofer": [
    "hwid",
    "eac-error",
    "patch-day",
    "isle-anti-cheat-undetected",
  ],
  ugc: ["eac-error", "hwid", "buy-guide"],
  "unlock-all": ["skins", "features", "stream-proof"],
};
const productBase = "/products/the-isle-cheats/";
const defaultAcquisitionSteps: AcquisitionStep[] = [
  {
    num: "01",
    title: "Review current status",
    desc: "Check the status line on cheats-isle.net and Discord #status before purchase, especially after a The Isle patch or client update.",
  },
  {
    num: "02",
    title: "Choose your access tier",
    desc: "Select Lite or Pro The Isle cheats, or the utility that matches your goal. Review the feature list before checkout via our checkout.",
  },
  {
    num: "03",
    title: "Contact the team",
    desc: "Open Discord and confirm availability, Steam on Windows PC platform, and payment details with your order email ready.",
  },
  {
    num: "04",
    title: "Follow guided setup",
    desc: "Use only the operator portal, patch loader, and setup guide. Test in community servers or a private session, load presets, then play matches, official servers or PvP.",
  },
];
function acquisitionFor(productName: string): ProductAcquisition {
  return { title: `How to get ${productName}`, steps: defaultAcquisitionSteps };
}
const sharedGoodToKnow =
  "The Isle and EAC receive frequent updates, especially on major The Isle patch days. Confirm module availability on the live status panel at cheats-isle.net before you purchase or launch. Overlay behavior may differ between matches, official servers, PvP and community servers after patches.";
const sharedLimitations =
  "Third-party software in The Isle can violate Steam on Windows PC and The Isle Terms of Service and lead to game bans, online bans or account action. You use this software at your own risk. Compatibility and availability can change after game, EAC, or Windows updates without notice.";
const wtSystemRequirements: SystemRequirement[] = [
  {
    icon: "reqWindows",
    text: "Supported 64-bit edition of Windows 10 or Windows 11.",
  },
  { icon: "reqSteam", text: "The Isle on Steam on Windows PC with latest patches applied." },
  {
    icon: "reqSettings",
    text: "Administrator access for loader installation and patch updates.",
  },
  {
    icon: "reqWifi",
    text: "Stable internet connection for portal access and patch delivery.",
  },
  {
    icon: "reqCpu",
    text: "A system that meets The Isle published hardware requirements.",
  },
];
type GalleryKey = keyof typeof galleryRaw;
const galleryRaw = {
  gpMapHack: {
    src: gameplayImages.mapOverlayIcon.src,
    alt: gameplayImages.mapOverlayIcon.alt,
    caption: gameplayImages.mapOverlayIcon.caption,
    captionDesc: gameplayImages.mapOverlayIcon.captionDesc,
  },
  gpScripts: {
    src: gameplayImages.aimbotFov.src,
    alt: gameplayImages.aimbotFov.alt,
    caption: gameplayImages.aimbotFov.caption,
    captionDesc: gameplayImages.aimbotFov.captionDesc,
  },
  gpZoomHack: {
    src: gameplayImages.espMapOverlay.src,
    alt: gameplayImages.espMapOverlay.alt,
    caption: gameplayImages.espMapOverlay.caption,
    captionDesc: gameplayImages.espMapOverlay.captionDesc,
  },
  gpSkinChanger: {
    src: gameplayImages.vehicleEsp.src,
    alt: gameplayImages.vehicleEsp.alt,
    caption: gameplayImages.vehicleEsp.caption,
    captionDesc: gameplayImages.vehicleEsp.captionDesc,
  },
  gpAutoKill: {
    src: gameplayImages.combatOverlay.src,
    alt: gameplayImages.combatOverlay.alt,
    caption: gameplayImages.combatOverlay.caption,
    captionDesc: gameplayImages.combatOverlay.captionDesc,
  },
  gpFarmBot: {
    src: gameplayImages.airEsp.src,
    alt: gameplayImages.airEsp.alt,
    caption: gameplayImages.airEsp.caption,
    captionDesc: gameplayImages.airEsp.captionDesc,
  },
  gpPlayerEsp: {
    src: gameplayImages.hackResults.src,
    alt: gameplayImages.hackResults.alt,
    caption: gameplayImages.hackResults.caption,
    captionDesc: gameplayImages.hackResults.captionDesc,
  },
  gpGroundEsp: {
    src: gameplayImages.groundEsp.src,
    alt: gameplayImages.groundEsp.alt,
    caption: gameplayImages.groundEsp.caption,
    captionDesc: gameplayImages.groundEsp.captionDesc,
  },
  gpMenuVisuals: {
    src: gameplayImages.menuVisuals.src,
    alt: gameplayImages.menuVisuals.alt,
    caption: gameplayImages.menuVisuals.caption,
    captionDesc: gameplayImages.menuVisuals.captionDesc,
  },
  gpMenuWorld: {
    src: gameplayImages.menuWorld.src,
    alt: gameplayImages.menuWorld.alt,
    caption: gameplayImages.menuWorld.caption,
    captionDesc: gameplayImages.menuWorld.captionDesc,
  },
  gpmenuAimbot: {
    src: gameplayImages.menuAimbot.src,
    alt: gameplayImages.menuAimbot.alt,
    caption: gameplayImages.menuAimbot.caption,
    captionDesc: gameplayImages.menuAimbot.captionDesc,
  },
  gpMenuMisc: {
    src: gameplayImages.menuMisc.src,
    alt: gameplayImages.menuMisc.alt,
    caption: gameplayImages.menuMisc.caption,
    captionDesc: gameplayImages.menuMisc.captionDesc,
  },
};
function slide(...keys: GalleryKey[]): ProductSlide[] {
  return keys.map((k) => {
    const item = galleryRaw[k];
    return {
      src: item.src,
      alt: item.alt,
      caption: item.caption,
      captionDesc: item.captionDesc,
    };
  });
}
function slugFromHref(href: string): string {
  const segment = href
    .replace(productBase, "")
    .replace(/^\//, "")
    .replace(/\/$/, "");
  return segment || "isle";
}
const tierAbout: Record<string, ProductPage["about"]> = {
  lite: [
    {
      type: "p",
      text: "Isle Lite is built for players who want information first. On The Isle, knowing where opponents, flank lurkers and open space are before you commit wins more fights than raw aim, Lite gives you that edge without bite assist automation.",
    },
    { type: "h2", text: "Low-profile by design" },
    {
      type: "p",
      text: "Lite skips bite assist and automation modules entirely. Your gameplay looks natural while player ESP, radar overlay and FOV changer keep you informed. Stream-proof mode hides overlays from OBS capture for content creators.",
    },
  ],
  pro: [
    {
      type: "p",
      text: "Isle Pro is the sweet spot for players who compete often. Soft aim, aim assist and strike timing helpers help you win attacking fights without obvious snap patterns, when you tune smoothing and FOV using our portal presets.",
    },
    { type: "h2", text: "Match tools + awareness combined" },
    {
      type: "p",
      text: "Pro inherits every Lite module and adds bite assist, target selector, shot timing and position-aware profiles. You read the play before it develops and finish with settings that stay human at default values.",
    },
  ],
  elite: [
    {
      type: "p",
      text: "Isle Elite is the private build for players who want everything, objective helpers, combat assist, skin cosmetics, full ESP suite and direct developer support. Limited slots keep the build maintainable and patch cycles fast.",
    },
    { type: "h2", text: "Use Elite responsibly" },
    {
      type: "p",
      text: "Elite power demands disciplined profiles. Test in community servers first, start with portal conservative presets, and scale up over days, not minutes. Staff in Discord help Elite users tune before their first matches, official servers or Competitive session.",
    },
  ],
};
const tierBodies: Record<string, ProductPage["body"]> = {
  lite: [
    { type: "h2", text: "Included modules" },
    {
      type: "p",
      text: "Player ESP with distance and name tags, opponent positioning and stamina markers, AI and pressing-trigger highlights, radar overlay, FOV changer, and stream-safe overlay hiding. Config presets for matches, official servers, PvP and community servers ship in the portal, load before you queue.",
    },
    { type: "h2", text: "Upgrade path" },
    {
      type: "p",
      text: "Lite license holders can upgrade to Pro through the portal without losing config backups. Compare tiers on the main product page before checkout via our checkout.",
    },
  ],
  pro: [
    { type: "h2", text: "Soft aim and aim assist" },
    {
      type: "p",
      text: "Soft aim, aim assist and shot prediction with curve and power helpers, target selector and per-weapon profiles for rifle, mid-tier dino, carnivore bite and pistol. Smoothing and FOV limits keep shots natural in matches and team fights. Start with portal presets, not max sliders.",
    },
    { type: "h2", text: "Recommended pairing" },
    {
      type: "p",
      text: "Pro is the most popular tier at cheats-isle.net, enough combat assist for busy matches and team fights queues. Pair with our bite assist guide in the blog before your first session.",
    },
  ],
  elite: [
    { type: "h2", text: "Full assist and progression suite" },
    {
      type: "p",
      text: "Objective helpers, combat assist, skin cosmetics and the full ESP suite with enemy and map alerts. Use community servers or a private session before live Community servers or Competitive play, Elite power requires disciplined profiles, not rage settings.",
    },
    { type: "h2", text: "Availability" },
    {
      type: "p",
      text: "Elite shows as limited slots on the status banner. Open a Discord ticket if checkout is gated, staff confirm slot availability before purchase.",
    },
  ],
};
const utilityBodies: Record<string, ProductPage["body"]> = {
  "hwid-spoofer": [
    { type: "h2", text: "When you need it" },
    {
      type: "p",
      text: "Use when fresh Steam on Windows PC accounts fail instantly on one PC but work elsewhere, classic hardware ban enforcement after an game ban action. Do not use for account-only bans; see [UGC](/products/the-isle-cheats/ugc/) instead.",
    },
    { type: "h2", text: "Full workflow" },
    {
      type: "p",
      text: "Restore point, driver cleanup, spoof application, cold reboot, identifier verification, then conservative cheat profile before joining a match. Full checklist ships in the portal and in our HWID blog guide.",
    },
  ],
  ugc: [
    { type: "h2", text: "What UGC covers" },
    {
      type: "p",
      text: "UGC (Unban & Governance Control) is an appeal workspace for Steam on Windows PC restrictions, EAC and online bans, trade holds and security flags. Build custom workflows, automate dispute steps and track case status from one dashboard, not a guaranteed unban service.",
    },
    { type: "h2", text: "Realistic expectations" },
    {
      type: "p",
      text: "Some game bans cannot be reversed. UGC organizes evidence and follow-ups for The Isle team review. Pair with [HWID Spoofer](/products/the-isle-cheats/hwid-spoofer/) when hardware is flagged, or a new account when reputation is burned.",
    },
  ],
  "unlock-all": [
    { type: "h2", text: "Local preview only" },
    {
      type: "p",
      text: "Skins display on your client for testing and content creation. Other players in the match see your actual inventory, not preview skins.",
    },
    { type: "h2", text: "Standalone skin changer" },
    {
      type: "p",
      text: "Buy standalone here if you want cosmetic preview without Lite or Pro match-assist modules.",
    },
  ],
};
const productContent: Record<
  string,
  Pick<
    ProductPage,
    | "overview"
    | "images"
    | "fullFeatures"
    | "goodToKnow"
    | "limitations"
    | "systemRequirements"
  >
> = {
  lite: {
    images: slide("gpMenuVisuals", "gpPlayerEsp", "gpMapHack", "gpMenuWorld"),
    goodToKnow: sharedGoodToKnow,
    limitations: sharedLimitations,
    systemRequirements: wtSystemRequirements,
    fullFeatures: [
      "Player ESP & role outline boxes",
      "Auto-spot & flank player tags",
      "Player, enemy & map markers",
      "Held-position & skill labels",
      "Radar overlay overlay",
      "Streamproof overlay mode",
      "Distance readouts",
      "Team color filter",
      "Opponent pressure alerts",
      "FOV changer",
      "Community servers / Competitive preset config",
      "PvP / community servers preset config",
      "Cloud config backup",
      "Patch auto-updater",
    ],
    overview: {
      title: "Built around a clear The Isle awareness workflow",
      paragraphs: [
        "Isle Lite focuses on player ESP, player & bot outlines, map markers, radar overlay and FOV changer, everything you need to read the match and find space without bite assist automation. Modules are grouped in the portal so you can tune distance, colors, and stream-proof mode before you queue.",
        "Lite is the entry path for matches, official servers and community servers players who want awareness with minimal report risk. No bite assist, no automation helpers, just readable overlays maintained every patch at cheats-isle.net.",
      ],
    },
  },
  pro: {
    images: slide("gpmenuAimbot", "gpScripts", "gpAutoKill", "gpPlayerEsp"),
    goodToKnow: sharedGoodToKnow,
    limitations: sharedLimitations,
    systemRequirements: wtSystemRequirements,
    fullFeatures: [
      "All Lite ESP & radar overlay modules",
      "Soft aim with smoothing",
      "Aim assist & curve helper",
      "Shot prediction & timing assist",
      "Target selector",
      "Position-specific profiles",
      "Strike timing control assist helper",
      "FOV circle drawing",
      "Smoothing & delay tuning",
      "Silent-safe default presets",
      "Opponent press alerts",
      "community servers test profile",
      "Cloud config backup",
      "Patch auto-updater",
      "Discord operator support",
    ],
    overview: {
      title: "Built around a clear The Isle match workflow",
      paragraphs: [
        "Isle Pro adds bite assist, aim assist, strike timing helpers and weapon profiles on top of every Lite module. Per-role profiles, smoothing and activation keys live in one match tab, tuned for matches and team fights when you start with portal presets, not max sliders.",
        "Pro is the most popular tier: enough assist for busy matches and team fights queues. Target selector and aim assist keep you clinical in the box while settings stay human at default values.",
      ],
    },
  },
  elite: {
    images: slide(
      "gpAutoKill",
      "gpFarmBot",
      "gpMenuVisuals",
      "gpmenuAimbot",
      "gpMenuMisc",
    ),
    goodToKnow: sharedGoodToKnow,
    limitations: sharedLimitations,
    systemRequirements: wtSystemRequirements,
    fullFeatures: [
      "All Lite + Pro modules",
      "Objective helpers",
      "Loot farm route pathing",
      "Auto pack & reward tracker",
      "Match assist",
      "Auto finish helper",
      "Full ESP suite",
      "Event & promo alerts",
      "Vision & proximity detector",
      "Skin unlock (Unlock All)",
      "Priority patch queue",
      "Direct dev Discord support",
      "Elite conservative presets",
      "Cloud config backup",
      "Patch auto-updater",
      "Private slot access",
    ],
    overview: {
      title: "Built around a full The Isle operator workflow",
      paragraphs: [
        "Elite tier is the top match package on this site, every Lite and Pro module plus objective helpers, skin cosmetics, priority patch delivery and the full ESP suite.",
        "Elite slots are limited so patch cycles stay fast and builds stay maintainable. Direct dev support in Discord helps you tune conservative profiles before joining Community servers or Competitive matches. Check the status banner on cheats-isle.net before purchase.",
      ],
    },
  },
  "hwid-spoofer": {
    images: slide("gpMenuVisuals", "gpGroundEsp", "gpMenuMisc"),
    goodToKnow:
      "Run the compatibility scan in the portal before spoofing. Create a Windows restore point first. Verify identifiers changed after a cold reboot before launching The Isle.",
    limitations:
      "Spoofing does not help account-only bans. Never stack two spoof tools. Shared or work PCs may not be suitable. You accept all risk from driver-level changes.",
    systemRequirements: [
      {
        icon: "reqWindows",
        text: "Windows 10 or 11 64-bit with administrator access.",
      },
      {
        icon: "reqRestorePoint",
        text: "Ability to create a system restore point before running.",
      },
      {
        icon: "reqShieldGuide",
        text: "Follow the portal setup guide before launching The Isle after spoofing.",
      },
      {
        icon: "reqWifi",
        text: "Stable connection for portal verification tools.",
      },
    ],
    fullFeatures: [
      "Disk serial profile tools",
      "MAC address rotation",
      "Restore point checklist",
      "Compatibility scan",
      "Driver conflict detection",
      "Post-spoof verification",
      "Identifier diff report",
      "Cold reboot guide",
      "Portal step-by-step workflow",
      "Discord recovery support",
    ],
    overview: {
      title: "Built around a clear hardware recovery workflow",
      paragraphs: [
        "This Isle HWID spoofer helps players recover when EAC flags PC hardware but the Steam on Windows PC account is still clean. Disk and MAC profile tools ship with a restore-point checklist, compatibility scan, and post-spoof verification steps.",
        "Use this path when fresh accounts fail instantly on one machine but work elsewhere, not for account-only bans. After spoofing, load a conservative cheat profile from cheats-isle.net before joining a match.",
      ],
    },
  },
  ugc: {
    images: slide("gpMenuVisuals", "gpPlayerEsp", "gpGroundEsp"),
    goodToKnow:
      "Gather order email, platform account details and restriction screenshots before opening a ticket. UGC structures appeals, it does not bypass platform review.",
    limitations:
      "UGC does not guarantee account restoration. Results vary by case type. Permanent game bans may require a new account path instead of appeal.",
    systemRequirements: [
      {
        icon: "reqMailOrder",
        text: "Order email used at checkout on cheats-isle.net.",
      },
      {
        icon: "reqShieldAccount",
        text: "Account details and ban or restriction notification if available.",
      },
      {
        icon: "reqWifiPortal",
        text: "Internet access for Discord support and case dashboard.",
      },
    ],
    fullFeatures: [
      "Custom appeal workflows",
      "Restriction dispute automation",
      "Case documentation templates",
      "Status tracking dashboard",
      "Identity verification guide",
      "Evidence upload structure",
      "Timeline tracker",
      "Follow-up response templates",
      "Multi-platform support",
    ],
    overview: {
      title: "Built around account recovery and appeal workflows",
      paragraphs: [
        "UGC (Unban & Governance Control) is our The Isle account recovery workspace, structured appeal workflows for Steam on Windows PC holds, game ban actions and platform restrictions, not instant unban guarantees.",
        "Build custom dispute paths, track case status and rebuild your presence with smart restriction-management tools. Support walks you through each step via Discord when you need hands-on help.",
      ],
    },
  },
  "unlock-all": {
    images: slide("gpSkinChanger", "gpMenuVisuals", "gpPlayerEsp"),
    goodToKnow:
      "Unlock All previews skins locally on your client. Other players in the match see your real inventory, not preview skins.",
    limitations:
      "Local preview only, does not modify Steam on Windows PC inventory or store state. Other players cannot see previewed kits, accessories or emotes.",
    systemRequirements: wtSystemRequirements,
    fullFeatures: [
      "Skin swap",
      "default & alternate skin preview",
      "Training dummy & preview skins",
      "Emote & accessory preview",
      "Map & HUD theme",
      "HUD & overlay theme",
      "Skin search & catalog",
      "Favorites list",
      "Skin preset export",
    ],
    overview: {
      title: "Built around a local cosmetic preview workflow",
      paragraphs: [
        "This skin cosmetics / Unlock All utility lets you browse character skins and cosmetics locally in The Isle, searchable catalog, favorites, and skin preset export without modifying live Steam on Windows PC purchases.",
        "Skins display on your client for testing and content creation. Other players see your actual inventory, not preview skins. Available standalone for cosmetic preview without match-assist modules.",
      ],
    },
  },
  'cloud-dma': {
    images: slide('gpMenuVisuals', 'gpGroundEsp', 'gpScripts'),
    goodToKnow:
      'Cloud DMA is a separate two-PC setup from Lite and Pro. Confirm hardware compatibility in Discord before checkout.',
    limitations:
      'Requires a second PC and compatible DMA hardware. Not a substitute for EAC appeals or HWID recovery on a single rig.',
    systemRequirements: wtSystemRequirements,
    fullFeatures: [
      'Second-PC DMA path',
      'Portal delivery & updates',
      'Compatibility checklist',
      'Discord setup support',
    ],
    overview: {
      title: 'DMA path for advanced setups',
      paragraphs: [
        'Cloud DMA targets buyers who already run a two-PC cheat stack for The Isle. It is sold separately from external Lite and Pro loaders on cheats-isle.net.',
        'Open a ticket with your hardware list before purchase so support can confirm the path fits your rig.',
      ],
    },
  },
};
function buildTierPages(): ProductPage[] {
  return t.cheats.items.map((cheat) => {
    const slug = slugFromHref(cheat.href);
    const content = productContent[slug];
    const displayName =
      cheat.name === "Lite" ? "Isle Lite" : "Isle Pro";
    return {
      slug,
      kind: "tier",
      badge: cheat.badge,
      tier: cheat.tier,
      name: cheat.name,
      title: cheat.title,
      subtitle: cheat.desc,
      desc: cheat.desc,
      features: cheat.features,
      more: cheat.more,
      variant: cheat.variant,
      buyUrl: checkoutForSlug(slug),
      images: content.images,
      overview: content.overview,
      acquisition: acquisitionFor(displayName),
      goodToKnow: content.goodToKnow,
      limitations: content.limitations,
      fullFeatures: content.fullFeatures,
      systemRequirements: content.systemRequirements,
      about: tierAbout[slug],
      body: tierBodies[slug] ?? [],
      relatedBlogSlugs: productRelatedBlogSlugs[slug] ?? [],
    };
  });
}
function buildUtilityPages(): ProductPage[] {
  return t.products.items
    .filter((p) => p.href !== productBase)
    .map((product) => {
      const slug = slugFromHref(product.href);
      const content = productContent[slug];
      return {
        slug,
        kind: "utility",
        badge: product.badge,
        category: product.category,
        name: product.title,
        title: product.title,
        subtitle: product.subtitle,
        desc: product.desc,
        features: product.features,
        more: product.more,
        buyUrl: checkoutForSlug(slug),
        images: content.images,
        overview: content.overview,
        acquisition: acquisitionFor(product.title),
        goodToKnow: content.goodToKnow,
        limitations: content.limitations,
        fullFeatures: content.fullFeatures,
        systemRequirements: content.systemRequirements,
        body: utilityBodies[slug] ?? [],
        relatedBlogSlugs: productRelatedBlogSlugs[slug] ?? [],
      };
    });
}
export const productPages: ProductPage[] = [
  ...buildTierPages(),
  ...buildUtilityPages(),
];
export const cheatPages = productPages.filter((p) => p.kind === "tier");
/** Indexable product detail pages, tiers + utilities. */ export const CATALOG_SLUGS =
  ["lite", "pro", "unlock-all", "hwid-spoofer", "ugc"] as const;
export type CatalogSlug = (typeof CATALOG_SLUGS)[number];
export const catalogProducts: ProductPage[] = CATALOG_SLUGS.map((slug) => {
  const page = productPages.find((p) => p.slug === slug);
  if (!page) throw new Error(`Missing catalog product: ${slug}`);
  return page;
});
/** Homepage / hub shop cards. */ export interface ShopCard {
  id: "lite" | "pro" | "skin-changer" | "hwid-spoofer" | "ugc" | "cloud-dma";
  eyebrow: string;
  title: string;
  desc: string;
  /** Product detail page (Details link). Never a /go/ checkout hop. */
  href: string;
  buyUrl: string;
  buyLabel: string;
  accent?: "popular" | "utility";
}
const liteHref = `${productBase}lite/`;
const proHref = `${productBase}pro/`;
const skinHref = `${productBase}unlock-all/`;
export const shopCards: ShopCard[] = [
  {
    id: "lite",
    eyebrow: "Awareness",
    title: "Lite",
    desc: "Player ESP, map overlay and FOV, see the map without aim assist.",
    href: liteHref,
    buyUrl: checkoutPath("isle"),
    buyLabel: "Get access",
  },
  {
    id: "pro",
    eyebrow: "Aim assist",
    title: "Pro",
    desc: "Soft aim and profiles on top of every Lite ESP module.",
    href: proHref,
    buyUrl: checkoutPath("isle"),
    buyLabel: "Get access",
    accent: "popular",
  },
  {
    id: "skin-changer",
    eyebrow: "Cosmetics",
    title: "Skin Changer",
    desc: "Preview skins, accessories and loadouts locally on your client.",
    href: skinHref,
    buyUrl: checkoutPath("isle"),
    buyLabel: "Get Skin Changer",
    accent: "utility",
  },
  {
    id: "hwid-spoofer",
    eyebrow: "System utility",
    title: "Spoofer",
    desc: "Rotate hardware IDs after an EAC flag.",
    href: `${productBase}hwid-spoofer/`,
    buyUrl: checkoutPath("isle"),
    buyLabel: "Get Spoofer",
    accent: "utility",
  },
  {
    id: "ugc",
    eyebrow: "Account recovery",
    title: "UGC",
    desc: "Structured appeals for Steam on Windows PC holds and account bans.",
    href: `${productBase}ugc/`,
    buyUrl: checkoutPath("isle"),
    buyLabel: "Get UGC",
    accent: "utility",
  },
  {
    id: "cloud-dma",
    eyebrow: "Hardware bridge",
    title: "Cloud DMA",
    desc: "Cloud DMA add-on for players who want external hardware routing with The Isle tools.",
    href: `${productBase}utilities/`,
    buyUrl: checkoutPath("isle"),
    buyLabel: "Get Cloud DMA",
    accent: "utility",
  },
];
/** Legacy detail pages kept for redirects/deep links, noindex + out of sitemap. */ export function isCatalogProductSlug(
  slug: string,
): slug is CatalogSlug {
  return (CATALOG_SLUGS as readonly string[]).includes(slug);
}
export function getProductPage(slug: string) {
  return productPages.find((p) => p.slug === slug);
}
export function getCheatPage(slug: string) {
  return cheatPages.find((p) => p.slug === slug);
}
/** Indexable product detail slugs only, legacy Lite/Pro/Unlock All redirect away. */ export function getAllProductSlugs() {
  return productPages
    .map((p) => p.slug)
    .filter((slug) => isCatalogProductSlug(slug));
}
export function getAllCheatSlugs() {
  return cheatPages.map((p) => p.slug);
}
const cheatsHubSlides = slide("gpMenuVisuals", "gpScripts", "gpAutoKill");
export const heroSlides = slide(
  "gpMenuVisuals",
  "gpmenuAimbot",
  "gpScripts",
  "gpAutoKill",
  "gpPlayerEsp",
  "gpFarmBot",
  "gpSkinChanger",
);
export const productHub = {
  path: productBase,
  title: t.products.title,
  subtitle: t.products.subtitle,
  description:
    "Buy The Isle cheats on Steam PC: Lite ESP-style ESP and loot radar, Pro bite assist and trigger-style assist, plus skin preview, HWID spoofer, UGC, and Cloud DMA. Pick a tier, then check loader status before checkout.",
  buyUrl: checkoutPath("isle"),
};
