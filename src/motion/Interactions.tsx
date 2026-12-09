import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

/* Cards that tilt toward the pointer. */
const TILT = '.drink, .collection-card, .occasion, .a-value, .polaroid';
/* Elements that lean toward the pointer. */
const MAGNET = '.btn, .circle-btn, .h-moments__nav, .drink__add, .socials a';
/* Elements that grow the cursor ring. */
const HOVERABLE = 'a, button, summary, select, input, textarea, label, .polaroid';

/**
 * Desktop-only micro-interactions, delegated from the document so they work on every page:
 * magnetic buttons, 3D tilt on cards, a soft cursor ring, and drag-to-scroll carousels.
 * Nothing runs on touch screens or under prefers-reduced-motion.
 */
export function Interactions() {
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return;

    document.documentElement.classList.add('has-cursor');
    const el = ring.current!;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3' });

    let tiltEl: HTMLElement | null = null;
    let magnetEl: HTMLElement | null = null;

    const resetTilt = () => {
      if (tiltEl) tiltEl.style.transform = '';
      tiltEl = null;
    };
    const resetMagnet = () => {
      if (magnetEl) magnetEl.style.translate = '';
      magnetEl = null;
    };

    const onMove = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      el.classList.remove('is-gone');
      const t = e.target as HTMLElement;

      el.classList.toggle('is-hover', !!t.closest(HOVERABLE));

      const tilt = t.closest<HTMLElement>(TILT);
      if (tilt !== tiltEl) resetTilt();
      if (tilt) {
        tiltEl = tilt;
        const r = tilt.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        const base = tilt.classList.contains('polaroid') ? 'scale(1.04)' : 'translateY(-8px)';
        tilt.style.transform = `perspective(900px) ${base} rotateX(${(-py * 8).toFixed(2)}deg) rotateY(${(px * 10).toFixed(2)}deg)`;
      }

      const magnet = t.closest<HTMLElement>(MAGNET);
      if (magnet !== magnetEl) resetMagnet();
      if (magnet) {
        magnetEl = magnet;
        const r = magnet.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.32;
        magnet.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
      }
    };

    const onLeaveWindow = () => {
      resetTilt();
      resetMagnet();
      el.classList.add('is-gone');
    };
    const onEnterWindow = () => el.classList.remove('is-gone');
    const onDown = () => el.classList.add('is-down');
    const onUp = () => el.classList.remove('is-down');

    // Drag-to-scroll for horizontal photo tracks.
    let drag: { track: HTMLElement; x: number; left: number; moved: boolean } | null = null;
    const onDragStart = (e: PointerEvent) => {
      const track = (e.target as HTMLElement).closest<HTMLElement>('.h-moments__track');
      if (!track || e.button !== 0) return;
      drag = { track, x: e.clientX, left: track.scrollLeft, moved: false };
      track.classList.add('is-dragging');
    };
    const onDragMove = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 4) drag.moved = true;
      drag.track.scrollLeft = drag.left - dx;
    };
    const onDragEnd = () => {
      if (!drag) return;
      drag.track.classList.remove('is-dragging');
      drag = null;
    };
    const blockDragImage = (e: DragEvent) => {
      if ((e.target as HTMLElement).closest('.h-moments__track')) e.preventDefault();
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('pointerup', onUp);
    document.addEventListener('pointerdown', onDragStart);
    window.addEventListener('pointermove', onDragMove, { passive: true });
    window.addEventListener('pointerup', onDragEnd);
    document.addEventListener('dragstart', blockDragImage);
    document.documentElement.addEventListener('mouseleave', onLeaveWindow);
    document.documentElement.addEventListener('mouseenter', onEnterWindow);

    return () => {
      document.documentElement.classList.remove('has-cursor');
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointerup', onUp);
      document.removeEventListener('pointerdown', onDragStart);
      window.removeEventListener('pointermove', onDragMove);
      window.removeEventListener('pointerup', onDragEnd);
      document.removeEventListener('dragstart', blockDragImage);
      document.documentElement.removeEventListener('mouseleave', onLeaveWindow);
      document.documentElement.removeEventListener('mouseenter', onEnterWindow);
      resetTilt();
      resetMagnet();
    };
  }, []);

  return <div className="cursor-ring is-gone" ref={ring} aria-hidden="true" />;
}
