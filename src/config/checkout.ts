import { CHECKOUT_URLS } from './checkout-redirects.mjs';

/** Affiliate checkout destinations. */
export const CHECKOUT = CHECKOUT_URLS;

export type CheckoutProduct = keyof typeof CHECKOUT;

/** URL slug for /go/[slug]/ checkout redirect pages. */
export const CHECKOUT_SLUGS: Record<CheckoutProduct, string> = {
  bf6: 'bf6',
  cloudDma: 'cloud-dma',
  skinChanger: 'skin-changer',
  hwidSpoofer: 'hwid-spoofer',
  ugc: 'ugc',
};

export const CHECKOUT_SLUG_TO_PRODUCT = Object.fromEntries(
  Object.entries(CHECKOUT_SLUGS).map(([product, slug]) => [slug, product as CheckoutProduct]),
) as Record<string, CheckoutProduct>;

/** On-site /go/* path for visible “Get access” / buy CTAs (302 to affiliate via middleware). */
export function checkoutPath(product: CheckoutProduct | string = 'bf6'): string {
  const slug =
    product in CHECKOUT_SLUGS
      ? CHECKOUT_SLUGS[product as CheckoutProduct]
      : Object.prototype.hasOwnProperty.call(CHECKOUT_SLUG_TO_PRODUCT, product)
        ? product
        : CHECKOUT_SLUGS.bf6;
  return `/go/${slug}/`;
}

/** Alias — same as checkoutPath (kept for call sites that want the redirect name). */
export function checkoutRedirectPath(product: CheckoutProduct = 'bf6'): string {
  return checkoutPath(product);
}

/** External affiliate URL (302 target for /go/*). */
export function checkoutExternalUrl(product: CheckoutProduct = 'bf6'): string {
  return CHECKOUT[product];
}

/** Default product checkout hop (on-site /go/bf6/). */
export const PRIMARY_CHECKOUT_PATH = checkoutPath('bf6');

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
      return checkoutPath('bf6');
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
    if (slug === 'bf6') return checkoutPath('bf6');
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
    href.includes('bf6-cheats') ||
    href.includes('%2Fproducts%2Fbf6') ||
    href.includes('/products/bf6') ||
    href.includes('%2Fproducts%2Fbf6')
  ) {
    return checkoutPath('bf6');
  }

  return href;
}