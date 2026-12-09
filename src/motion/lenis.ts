import type Lenis from 'lenis';

/* Shared handle to the single Lenis instance (null under reduced motion). */
let instance: Lenis | null = null;

export function setLenis(l: Lenis | null) {
  instance = l;
}

export function getLenis() {
  return instance;
}

/** Smoothly scrolls to an element (or the top), leaving room for the fixed header. */
export function scrollToTarget(target: HTMLElement | 0, immediate = false) {
  const offset = -90;
  if (instance) {
    instance.scrollTo(target === 0 ? 0 : target, { offset: target === 0 ? 0 : offset, immediate, duration: 1.4 });
    return;
  }
  if (target === 0) window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });
  else window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY + offset, behavior: immediate ? 'auto' : 'smooth' });
}
