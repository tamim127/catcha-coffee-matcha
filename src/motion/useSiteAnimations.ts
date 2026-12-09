import { useLayoutEffect, type RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * One animation engine for every page. Elements opt in with data attributes:
 *
 *  [data-intro]        hero text lines rise in on load (use on each line/block)
 *  [data-reveal]       fades up when it enters the viewport
 *  [data-stagger]      its direct children fade up in sequence
 *  [data-clip]         organic arch/wipe mask reveal when it enters the viewport
 *  [data-parallax="n"] moves vertically with scroll (n = speed, e.g. 0.12)
 *  [data-float]        gentle looping float (decorative items only)
 *  [data-rotate-in]    photo rotates into its tilted position
 *  [data-zoom]         full-bleed image settles from a slight zoom on load
 *  [data-spin]         rotates gently as it scrolls through the viewport
 *  [data-slide]        slides in from "left" or "right"
 *
 * Everything runs inside a gsap.context so it is cleaned up on route change.
 * Under prefers-reduced-motion the elements stay in their final state.
 */
export function useSiteAnimations(scope: RefObject<HTMLElement>) {
  useLayoutEffect(() => {
    const root = scope.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      // Intro: hero copy rises in as the page curtain lifts
      const intro = root.querySelectorAll<HTMLElement>('[data-intro]');
      if (intro.length) {
        gsap.from(intro, {
          y: 70,
          opacity: 0,
          duration: 1.3,
          ease: 'expo.out',
          stagger: 0.1,
          delay: 0.6,
        });
      }

      // Hero depth: photo drifts slower than the page, copy lifts and fades as you scroll away
      root.querySelectorAll<HTMLElement>('.h-hero').forEach((hero) => {
        const st = { trigger: hero, start: 'top top', end: 'bottom top', scrub: true };
        const media = hero.querySelector('.h-hero__media');
        const copy = hero.querySelector('.h-hero__copy');
        if (media) gsap.to(media, { yPercent: 14, ease: 'none', scrollTrigger: st });
        if (copy) gsap.to(copy, { y: -70, opacity: 0.15, ease: 'none', scrollTrigger: st });
      });

      // Section headings: each word rises from behind a mask
      root.querySelectorAll<HTMLElement>('h2').forEach((h) => {
        const words = splitWords(h);
        if (!words.length) return;
        gsap.from(words, {
          yPercent: 115,
          rotate: 4,
          duration: 1.1,
          ease: 'expo.out',
          stagger: 0.045,
          scrollTrigger: { trigger: h, start: 'top 90%', once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        if (el.tagName === 'H2') return; // handled word by word above
        gsap.from(el, {
          y: 44,
          opacity: 0,
          duration: 1.1,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((group) => {
        const st = { trigger: group, start: 'top 88%', once: true };
        gsap.from(group.children, {
          y: 56,
          opacity: 0,
          duration: 1.1,
          ease: 'expo.out',
          stagger: 0.09,
          scrollTrigger: st,
        });
        // Photos inside cards settle from a slight zoom
        const imgs = group.querySelectorAll(':scope > * img');
        if (imgs.length) {
          gsap.from(imgs, { scale: 1.18, duration: 1.8, ease: 'expo.out', stagger: 0.09, clearProps: 'scale', scrollTrigger: st });
        }
      });

      gsap.utils.toArray<HTMLElement>('[data-clip]').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(14% 10% 14% 10% round 240px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 24px)',
            duration: 1.6,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-rotate-in]').forEach((el) => {
        gsap.from(el, {
          rotate: -6,
          y: 60,
          opacity: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const speed = Number(el.dataset.parallax ?? 0.12);
        gsap.fromTo(
          el,
          { yPercent: -speed * 100 },
          {
            yPercent: speed * 100,
            ease: 'none',
            scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        );
      });

      // Slow settle-in zoom for full-bleed hero images
      gsap.utils.toArray<HTMLElement>('[data-zoom]').forEach((el) => {
        gsap.fromTo(el, { scale: 1.14 }, { scale: 1, duration: 2.4, ease: 'expo.out' });
      });

      // Rotates with scroll (round drink photos)
      gsap.utils.toArray<HTMLElement>('[data-spin]').forEach((el) => {
        gsap.fromTo(
          el,
          { rotate: -18 },
          {
            rotate: 18,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        );
      });

      // Slides in from the side ("left" or "right")
      gsap.utils.toArray<HTMLElement>('[data-slide]').forEach((el) => {
        gsap.from(el, {
          xPercent: el.dataset.slide === 'right' ? 18 : -18,
          opacity: 0,
          duration: 1.4,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-float]').forEach((el, i) => {
        gsap.to(el, {
          y: -18,
          rotate: i % 2 ? 4 : -4,
          duration: 3 + (i % 3),
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });
      });
    }, root);

    // Refresh measurements after images and fonts settle (debounced).
    let timer = 0;
    const refresh = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    };
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);
    const pending = Array.from(root.querySelectorAll('img')).filter((img) => !img.complete);
    pending.forEach((img) => img.addEventListener('load', refresh, { once: true }));

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('load', refresh);
      pending.forEach((img) => img.removeEventListener('load', refresh));
      ctx.revert();
    };
  }, [scope]);
}

/**
 * Wraps every word of a heading in a mask span (keeping <em>, <br> and script spans intact)
 * and returns the inner spans to animate. Safe to call twice: the second call reuses the split.
 */
function splitWords(heading: HTMLElement): HTMLElement[] {
  if (heading.dataset.split !== 'done') {
    const walk = (node: Node) => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const text = child.textContent ?? '';
          if (!text.trim()) return;
          const frag = document.createDocumentFragment();
          text.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(part));
              return;
            }
            const mask = document.createElement('span');
            mask.className = 'w';
            const inner = document.createElement('span');
            inner.className = 'wi';
            inner.textContent = part;
            mask.appendChild(inner);
            frag.appendChild(mask);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === Node.ELEMENT_NODE && (child as Element).tagName !== 'BR') {
          walk(child);
        }
      });
    };
    walk(heading);
    heading.dataset.split = 'done';
  }
  return Array.from(heading.querySelectorAll<HTMLElement>('.wi'));
}
