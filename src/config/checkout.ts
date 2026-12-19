import { CHECKOUT_URLS } from './checkout-redirects.mjs';

/** Affiliate checkout destinations. */
export const CHECKOUT = CHECKOUT_URLS;

export type CheckoutProduct = keyof typeof CHECKOUT;

/** URL slug for /go/[slug]/ checkout redirect pages. */
export const CHECKOUT_SLUGS: Record<CheckoutProduct, string> = {
  isle: 'isle',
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
  return 'isle';
}

/** Direct Zadeyo URL for Get access / Buy buttons. */
export function checkoutPath(product: CheckoutProduct | string = 'isle'): string {
  return CHECKOUT[resolveCheckoutProduct(product)];
}

/** On-site /go/* hop (middleware redirect only — not used on buy CTAs). */
export function checkoutHopPath(product: CheckoutProduct | string = 'isle'): string {
  const slug = CHECKOUT_SLUGS[resolveCheckoutProduct(product)];
  return `/go/${slug}/`;
}

/** Alias — same as checkoutHopPath. */
export function checkoutRedirectPath(product: CheckoutProduct = 'isle'): string {
  return checkoutHopPath(product);
}

/** External affiliate URL (302 target for /go/*). */
export function checkoutExternalUrl(product: CheckoutProduct = 'isle'): string {
  return CHECKOUT[product];
}

/** default isle tier checkout (Zadeyo). */
export const PRIMARY_CHECKOUT_PATH = checkoutPath('isle');

/** Map internal product slugs to the primary Novaxware checkout (all buy CTAs). */
export function checkoutForSlug(_slug: string): string {
  return checkoutPath('isle');
}

/** Resolve blog CTA or legacy href values to on-site /go/* hops (never expose affiliate host in HTML). */
export function resolveCheckoutHref(href: string): string {
  const normalized = href.startsWith('/') ? href : `/${href}`;
  const goMatch = normalized.match(/^\/go\/([^/]+)\/?$/);
  if (goMatch) {
    const slug = goMatch[1];
    const product = CHECKOUT_SLUG_TO_PRODUCT[slug];
    if (product) return checkoutPath(product);
    if (slug === 'isle') return checkoutPath('isle');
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
    href.includes('the-isle-novaxware') ||
    href.includes('%2Fproducts%2Fthe-isle-novaxware') ||
    href.includes('the-isle-cheats') ||
    href.includes('%2Fproducts%2Fisle') ||
    href.includes('/products/isle')
  ) {
    return checkoutPath('isle');
  }

  return href;
}