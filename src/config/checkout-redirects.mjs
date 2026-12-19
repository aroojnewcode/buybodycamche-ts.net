/** Checkout destinations keyed by internal product id (affiliate go links). */
const THE_ISLE_NOVAXWARE_CHECKOUT =
  'https://zadeyo.com/go/RIJA?to=%2Fproducts%2Fthe-isle-novaxware&sf=zadeyo';

export const CHECKOUT_URLS = {
  isle: THE_ISLE_NOVAXWARE_CHECKOUT,
  cloudDma: THE_ISLE_NOVAXWARE_CHECKOUT,
  skinChanger: THE_ISLE_NOVAXWARE_CHECKOUT,
  hwidSpoofer: THE_ISLE_NOVAXWARE_CHECKOUT,
  ugc: THE_ISLE_NOVAXWARE_CHECKOUT,
};

/** Checkout paths → external product URLs (Node serve, CF _redirects, Astro middleware). */
export const CHECKOUT_PATH_REDIRECTS = new Map([
  ['/go/isle', CHECKOUT_URLS.isle],
  ['/go/isle/', CHECKOUT_URLS.isle],
  ['/go/cloud-dma', CHECKOUT_URLS.cloudDma],
  ['/go/cloud-dma/', CHECKOUT_URLS.cloudDma],
  ['/go/skin-changer', CHECKOUT_URLS.skinChanger],
  ['/go/skin-changer/', CHECKOUT_URLS.skinChanger],
  ['/go/hwid-spoofer', CHECKOUT_URLS.hwidSpoofer],
  ['/go/hwid-spoofer/', CHECKOUT_URLS.hwidSpoofer],
  ['/go/ugc', CHECKOUT_URLS.ugc],
  ['/go/ugc/', CHECKOUT_URLS.ugc],
]);

export function resolveCheckoutPathRedirect(pathname) {
  const direct = CHECKOUT_PATH_REDIRECTS.get(pathname);
  if (direct) return direct;

  if (pathname !== '/' && !pathname.endsWith('/')) {
    return CHECKOUT_PATH_REDIRECTS.get(`${pathname}/`) ?? null;
  }

  return null;
}