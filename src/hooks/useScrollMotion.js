import { useEffect, useState } from 'react';
import LocomotiveScroll from 'locomotive-scroll';

let sharedLocomotive = null;

/**
 * Scroll smoothly using the active Locomotive Scroll instance, falling back cleanly
 * when reduced-motion is enabled or before initialization.
 */
export function smoothScrollTo(target, options = {}) {
  if (typeof window === 'undefined') return;

  if (sharedLocomotive) {
    sharedLocomotive.scrollTo(target, {
      offset: options.offset ?? (typeof target === 'number' ? 0 : -96),
      duration: options.duration ?? 1.25,
      immediate: Boolean(options.immediate),
      force: Boolean(options.immediate), // also works while a drawer has paused scrolling
    });
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: options.immediate ? 'auto' : 'smooth' });
  } else if (target instanceof HTMLElement) {
    target.scrollIntoView({ behavior: options.immediate ? 'auto' : 'smooth', block: 'start' });
  } else if (typeof target === 'string') {
    const el = document.querySelector(target);
    if (el) el.scrollIntoView({ behavior: options.immediate ? 'auto' : 'smooth', block: 'start' });
  }
}

/**
 * Initializes global Locomotive Scroll (silky momentum/inertia wheel physics),
 * attaches one-time IntersectionObserver reveal animations (`[data-reveal]`),
 * and drives rAF-lerped continuous scroll progress (`[data-parallax]`).
 */
export function useScrollMotion(routeKey = 'home', isLocked = false) {
  const [isScrolled, setIsScrolled] = useState(false);

  // 1. Mount & manage global Locomotive Scroll instance once for the whole site
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return undefined;

    const loco = new LocomotiveScroll({
      lenisOptions: {
        lerp: 0.082,
        duration: 1.35,
        smoothWheel: true,
        wheelMultiplier: 0.92,
        touchMultiplier: 1.45,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      },
      autoStart: true,
      enableTouchSpeed: false,
    });

    sharedLocomotive = loco;

    return () => {
      loco.destroy();
      if (sharedLocomotive === loco) {
        sharedLocomotive = null;
      }
    };
  }, []);

  // 2. Lock or unlock page scroll cleanly when full-screen drawers/modals are open
  useEffect(() => {
    if (!sharedLocomotive) return;
    if (isLocked) {
      sharedLocomotive.stop();
    } else {
      sharedLocomotive.start();
    }
  }, [isLocked]);

  // 3. Re-sync reveals, parallax elements, and Locomotive bounds whenever route/view changes
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));

    if (prefersReduced) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    // Recalculate Locomotive Scroll dimensions after React renders new route DOM
    const resizeTimer = window.setTimeout(() => {
      if (sharedLocomotive) sharedLocomotive.resize();
    }, 80);

    // One-time IntersectionObserver entrance for every [data-reveal] element
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -36px 0px',
      }
    );

    revealEls.forEach((el) => observer.observe(el));

    // Continuous silky rAF-lerped scroll motion across every [data-parallax] element
    const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]')).map((el) => ({
      el,
      current: 0,
      target: 0,
    }));

    let rafId = null;
    let needsTick = true;

    const computeTargets = () => {
      const vh = window.innerHeight || 900;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      setIsScrolled(scrollY > 36);

      parallaxEls.forEach((item) => {
        const rect = item.el.getBoundingClientRect();
        const center = rect.top + rect.height * 0.5;
        // Normalized -1 (above viewport) to +1 (below viewport), 0 at viewport center
        const norm = Math.max(-1.25, Math.min(1.25, (center - vh * 0.5) / (vh * 0.65)));
        item.target = norm;
      });
      needsTick = true;
    };

    const tick = () => {
      let moving = false;
      parallaxEls.forEach((item) => {
        const diff = item.target - item.current;
        if (Math.abs(diff) > 0.0008) {
          item.current += diff * 0.14;
          item.el.style.setProperty('--scroll-p', item.current.toFixed(4));
          moving = true;
        } else if (item.current !== item.target) {
          item.current = item.target;
          item.el.style.setProperty('--scroll-p', item.current.toFixed(4));
        }
      });

      if (moving || needsTick) {
        needsTick = false;
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const onScrollOrResize = () => {
      computeTargets();
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    computeTargets();
    // Initialize current directly on mount to prevent initial jump
    parallaxEls.forEach((item) => {
      item.current = item.target;
      item.el.style.setProperty('--scroll-p', item.current.toFixed(4));
    });

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      window.clearTimeout(resizeTimer);
      observer.disconnect();
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [routeKey]);

  return { isScrolled };
}
