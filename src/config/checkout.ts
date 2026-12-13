import { CHECKOUT_URLS } from './checkout-redirects.mjs';

/** Affiliate checkout destinations. */
export const CHECKOUT = CHECKOUT_URLS;

export type CheckoutProduct = keyof typeof CHECKOUT;

/** URL slug for /go/[slug]/ checkout redirect pages. */
export const CHECKOUT_SLUGS: Record<CheckoutProduct, string> = {
  marathon: 'marathon',
  cloudDma: 'cloud-dma',
  skinChanger: 'skin-changer',
  hwidSpoofer: 'hwid-spoofer',
  ugc: 'ugc',
};

export const CHECKOUT_SLUG_TO_PRODUCT = Object.fromEntries(
  Object.entries(CHECKOUT_SLUGS).map(([product, slug]) => [slug, product as CheckoutProduct]),
) as Record<string, CheckoutProduct>;

function resolveCheckoutProduct(product: CheckoutProduct | string): CheckoutProduct {
  if (product in CHECKOUT_SLUGS) return product as CheckoutProduct;
  if (Object.prototype.hasOwnProperty.call(CHECKOUT_SLUG_TO_PRODUCT, product)) {
    return CHECKOUT_SLUG_TO_PRODUCT[product];
  }
  return 'marathon';
}

/** Direct Zadeyo URL for Get access / Buy buttons. */
export function checkoutPath(product: CheckoutProduct | string = 'marathon'): string {
  return CHECKOUT[resolveCheckoutProduct(product)];
}

/** On-site /go/* hop (middleware redirect only — not used on buy CTAs). */
export function checkoutHopPath(product: CheckoutProduct | string = 'marathon'): string {
  const slug = CHECKOUT_SLUGS[resolveCheckoutProduct(product)];
  return `/go/${slug}/`;
}

/** Alias — same as checkoutHopPath. */
export function checkoutRedirectPath(product: CheckoutProduct = 'marathon'): string {
  return checkoutHopPath(product);
}

/** External affiliate URL (302 target for /go/*). */
export function checkoutExternalUrl(product: CheckoutProduct = 'marathon'): string {
  return CHECKOUT[product];
}

/** Default marathon tier checkout (Zadeyo). */
export const PRIMARY_CHECKOUT_PATH = checkoutPath('marathon');

/** Map internal product slugs to on-site checkout hops. */
export function checkoutForSlug(slug: string): string {
  switch (slug) {
    case 'unlock-all':
      return checkoutPath('skinChanger');
    case 'hwid-spoofer':
      return checkoutPath('hwidSpoofer');
    case 'ugc':
    case 'account-recovery':
      return checkoutPath('ugc');
    case 'lite':
    case 'pro':
    case 'elite':
    default:
      return checkoutPath('marathon');
  }
}

/** Resolve blog CTA or legacy href values to on-site /go/* hops (never expose affiliate host in HTML). */
export function resolveCheckoutHref(href: string): string {
  const normalized = href.startsWith('/') ? href : `/${href}`;
  const goMatch = normalized.match(/^\/go\/([^/]+)\/?$/);
  if (goMatch) {
    const slug = goMatch[1];
    const product = CHECKOUT_SLUG_TO_PRODUCT[slug];
    if (product) return checkoutPath(product);
    if (slug === 'marathon') return checkoutPath('marathon');
  }

  if (!href.startsWith('http')) {
    return normalized;
  }

  for (const [product, url] of Object.entries(CHECKOUT) as [CheckoutProduct, string][]) {
    if (href === url || href.startsWith(`${url}&`) || href.startsWith(`${url}?`)) {
      return checkoutPath(product);
    }
  }

  if (href.includes('%2Fproducts%2Fhwid-spoofer') || href.includes('/products/hwid-spoofer')) {
    return checkoutPath('hwidSpoofer');
  }
  if (href.includes('%2Fproducts%2Fskin-changer') || href.includes('/products/skin-changer')) {
    return checkoutPath('skinChanger');
  }
  if (href.includes('%2Fproducts%2Fugc') || href.includes('/products/ugc')) {
    return checkoutPath('ugc');
  }
  if (href.includes('%2Fproducts%2Fcloud-dma') || href.includes('/products/cloud-dma')) {
    return checkoutPath('cloudDma');
  }
  if (
    href.includes('marathon-cheats') ||
    href.includes('%2Fproducts%2Fmarathon') ||
    href.includes('/products/marathon')
  ) {
    return checkoutPath('marathon');
  }

  return href;
}