export const HERO_AUTOPLAY_MS = 4800;

type EmblaApi = {
  selectedScrollSnap: () => number;
  scrollTo: (n: number) => void;
  scrollPrev: () => void;
  scrollNext: () => void;
  on: (event: string, cb: () => void) => void;
  plugins: () => { autoplay?: AutoplayPlugin };
};

type AutoplayPlugin = {
  stop: () => void;
  play: () => void;
  reset?: () => void;
  isPlaying?: () => boolean;
};

type CarouselInstance = {
  api: EmblaApi;
  destroy: () => void;
};

function restartProgress(progressEl: HTMLElement) {
  progressEl.style.animation = 'none';
  void progressEl.offsetWidth;
  progressEl.style.animation = `hero-embla-progress ${HERO_AUTOPLAY_MS}ms linear forwards`;
}

function bindHeroNav(wrapper: HTMLElement, api: EmblaApi, autoplay: AutoplayPlugin) {
  const prev = wrapper.querySelector<HTMLButtonElement>('[data-hero-embla-prev]');
  const next = wrapper.querySelector<HTMLButtonElement>('[data-hero-embla-next]');
  if (!prev && !next) return;

  const resumeTimer = () => {
    if (autoplay.reset) autoplay.reset();
    else autoplay.play();
  };

  prev?.addEventListener('click', (event) => {
    event.preventDefault();
    api.scrollPrev();
    resumeTimer();
  });
  next?.addEventListener('click', (event) => {
    event.preventDefault();
    api.scrollNext();
    resumeTimer();
  });
}

function bindHeroHoverReveal(wrapper: HTMLElement) {
  const reveal = () => wrapper.classList.add('is-carousel-hover');
  const hide = () => wrapper.classList.remove('is-carousel-hover');
  wrapper.addEventListener('mouseenter', reveal);
  wrapper.addEventListener('mouseleave', hide);
  wrapper.addEventListener('focusin', reveal);
  wrapper.addEventListener('focusout', (event) => {
    if (!wrapper.contains(event.relatedTarget as Node | null)) hide();
  });
}

function bindHeroDots(wrapper: HTMLElement, api: EmblaApi, autoplay: AutoplayPlugin) {
  const dotsRoot = wrapper.querySelector('[data-hero-embla-dots]');
  if (!dotsRoot) return;

  const dots = Array.from(dotsRoot.querySelectorAll<HTMLButtonElement>('[data-hero-embla-dot]'));

  const syncProgress = () => {
    const index = api.selectedScrollSnap();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    dots.forEach((dot, i) => {
      const progress = dot.querySelector<HTMLElement>('[data-hero-embla-progress]');
      if (!progress) return;

      progress.style.animation = 'none';
      progress.style.width = i === index && reducedMotion ? '100%' : '0%';

      if (i === index && !reducedMotion) {
        restartProgress(progress);
      }
    });
  };

  const setActive = () => {
    const index = api.selectedScrollSnap();
    dots.forEach((dot, i) => {
      const active = i === index;
      dot.dataset.active = active ? 'true' : 'false';
      dot.setAttribute('aria-selected', active ? 'true' : 'false');
      dot.tabIndex = active ? 0 : -1;
    });
    syncProgress();
  };

  dots.forEach((dot) => {
    const index = Number(dot.getAttribute('data-hero-embla-dot'));
    dot.addEventListener('click', () => {
      api.scrollTo(index);
      // Resume the timer after a manual pick (do not permanently stop).
      if (autoplay.reset) autoplay.reset();
      else autoplay.play();
    });
  });

  api.on('select', setActive);
  api.on('reInit', setActive);
  setActive();
}

function ensurePlaying(autoplay: AutoplayPlugin) {
  if (document.hidden) return;
  if (autoplay.isPlaying && autoplay.isPlaying()) return;
  autoplay.play();
}

async function initHeroCarousels(root: ParentNode = document) {
  const nodes = [...root.querySelectorAll<HTMLElement>('[data-hero-embla]')].filter(
    (node) => node.dataset.heroEmblaReady !== 'true',
  );
  if (!nodes.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const { createCarousel } = await import('@starwind-ui/runtime/carousel');
    nodes.forEach((carouselRoot) => {
      const wrapper = carouselRoot.closest('[data-hero-embla-wrap]');
      if (!wrapper) return;
      const noopAutoplay = {
        stop: () => {},
        play: () => {},
        reset: () => {},
        isPlaying: () => false,
      } as AutoplayPlugin;
      const instance = createCarousel(carouselRoot, {
        opts: { loop: true, align: 'start' },
      }) as CarouselInstance;
      carouselRoot.dataset.heroEmblaReady = 'true';
      bindHeroDots(wrapper as HTMLElement, instance.api, noopAutoplay);
      bindHeroNav(wrapper as HTMLElement, instance.api, noopAutoplay);
      bindHeroHoverReveal(wrapper as HTMLElement);
    });
    return;
  }

  const [{ createCarousel }, autoplayMod] = await Promise.all([
    import('@starwind-ui/runtime/carousel'),
    import('embla-carousel-autoplay'),
  ]);

  const Autoplay = autoplayMod.default;
  if (typeof Autoplay !== 'function') {
    console.warn('[hero-embla] embla-carousel-autoplay default export missing');
    return;
  }

  nodes.forEach((carouselRoot) => {
    const wrapper = carouselRoot.closest('[data-hero-embla-wrap]');
    if (!wrapper) return;

    // Tear down any plugin-less instance that claimed this root first
    // (Starwind caches createCarousel in a WeakMap).
    try {
      (createCarousel(carouselRoot) as CarouselInstance).destroy();
    } catch {
      // No instance yet.
    }

    // stopOnInteraction MUST be false when stopOnMouseEnter is true —
    // otherwise mouseleave never resumes (embla-carousel-autoplay behavior).
    const autoplay = Autoplay({
      delay: HERO_AUTOPLAY_MS,
      playOnInit: true,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
      stopOnFocusIn: false,
    }) as AutoplayPlugin;

    const instance = createCarousel(carouselRoot, {
      opts: { loop: true, align: 'start', duration: 20, watchDrag: true },
      plugins: [autoplay],
    }) as CarouselInstance;

    carouselRoot.dataset.heroEmblaReady = 'true';
    bindHeroDots(wrapper as HTMLElement, instance.api, autoplay);
    bindHeroNav(wrapper as HTMLElement, instance.api, autoplay);
    bindHeroHoverReveal(wrapper as HTMLElement);

    const pauseWhenHidden = () => {
      if (document.hidden) autoplay.stop();
      else ensurePlaying(autoplay);
    };
    document.addEventListener('visibilitychange', pauseWhenHidden);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting && !document.hidden) ensurePlaying(autoplay);
        else autoplay.stop();
      },
      { threshold: 0.2 },
    );
    io.observe(carouselRoot);

    // Kick once after layout — covers late image/size settles.
    requestAnimationFrame(() => ensurePlaying(autoplay));
  });
}

function preventHeroImageDrag(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-hero-embla-wrap]').forEach((wrapper) => {
    if (wrapper.dataset.heroDragGuard === 'true') return;
    wrapper.dataset.heroDragGuard = 'true';
    wrapper.addEventListener(
      'dragstart',
      (event) => {
        event.preventDefault();
      },
      { capture: true },
    );
  });
}

function slideWidthPx(viewport: HTMLElement): number {
  return viewport.clientWidth || viewport.getBoundingClientRect().width;
}

function scrollHeroToIndex(viewport: HTMLElement, index: number) {
  const w = slideWidthPx(viewport);
  if (w <= 0) return;
  viewport.scrollTo({ left: w * index, behavior: 'smooth' });
}

function activeIndexFromScroll(viewport: HTMLElement): number {
  const w = slideWidthPx(viewport);
  if (w <= 0) return 0;
  return Math.round(viewport.scrollLeft / w);
}

function syncMobileHeroDots(wrapper: HTMLElement, viewport: HTMLElement) {
  const dotsRoot = wrapper.querySelector('[data-hero-embla-dots]');
  if (!dotsRoot) return;
  const index = activeIndexFromScroll(viewport);
  dotsRoot.querySelectorAll<HTMLButtonElement>('[data-hero-embla-dot]').forEach((dot, i) => {
    const active = i === index;
    dot.dataset.active = active ? 'true' : 'false';
    dot.setAttribute('aria-selected', active ? 'true' : 'false');
  });
}

/** Native scroll-snap carousel on mobile — wires arrows + dots without Embla. */
export function setupMobileHeroScroll(root: ParentNode = document) {
  preventHeroImageDrag(root);

  root.querySelectorAll<HTMLElement>('[data-hero-embla-wrap]').forEach((wrapper) => {
    if (wrapper.dataset.heroMobileScrollReady === 'true') return;
    const viewport = wrapper.querySelector<HTMLElement>('[data-sw-carousel-viewport]');
    if (!viewport) return;

    wrapper.dataset.heroMobileScrollReady = 'true';
    wrapper.setAttribute('data-hero-scroll-only', 'true');

    const applySlideWidth = () => {
      const w = slideWidthPx(viewport);
      if (w > 0) wrapper.style.setProperty('--hero-slide-width', `${w}px`);
    };
    applySlideWidth();

    const prev = wrapper.querySelector<HTMLButtonElement>('[data-hero-embla-prev]');
    const next = wrapper.querySelector<HTMLButtonElement>('[data-hero-embla-next]');

    prev?.addEventListener('click', (event) => {
      event.preventDefault();
      const w = slideWidthPx(viewport);
      viewport.scrollBy({ left: -w, behavior: 'smooth' });
    });
    next?.addEventListener('click', (event) => {
      event.preventDefault();
      const w = slideWidthPx(viewport);
      viewport.scrollBy({ left: w, behavior: 'smooth' });
    });

    wrapper
      .querySelectorAll<HTMLButtonElement>('[data-hero-embla-dot]')
      .forEach((dot) => {
        const index = Number(dot.getAttribute('data-hero-embla-dot'));
        dot.addEventListener('click', () => scrollHeroToIndex(viewport, index));
      });

    let scrollRaf = 0;
    viewport.addEventListener('scroll', () => {
      cancelAnimationFrame(scrollRaf);
      scrollRaf = requestAnimationFrame(() => syncMobileHeroDots(wrapper, viewport));
    });

    window.addEventListener('resize', applySlideWidth);
    syncMobileHeroDots(wrapper, viewport);
  });
}

export function setupHeroEmbla() {
  const mobile = window.matchMedia('(max-width: 767px)').matches;

  const run = () => {
    if (mobile) {
      setupMobileHeroScroll();
      return;
    }
    preventHeroImageDrag();
    void initHeroCarousels();
  };

  run();
  document.addEventListener('astro:page-load', run);
}
