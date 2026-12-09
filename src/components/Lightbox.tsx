import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { getLenis } from '../motion/lenis';

/* Photos inside these are decorative or already a control, so they never open the viewer. */
const SKIP = 'a, button, [aria-hidden="true"], .h-hero__media, .h-cta__bg, .site-footer, .boot-screen';

export function Lightbox() {
  const [photo, setPhoto] = useState<{ src: string; alt: string } | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let down = { x: 0, y: 0 };
    const onDown = (e: PointerEvent) => {
      down = { x: e.clientX, y: e.clientY };
    };
    const onClick = (e: MouseEvent) => {
      if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) return;
      // Tilting cards move the photo under the pointer, so the click can land on its parent.
      const hit =
        (e.target as HTMLElement).closest<HTMLImageElement>('main img') ??
        document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLImageElement>('main img');
      if (!hit || hit.closest(SKIP)) return;
      const src = hit.currentSrc || hit.src;
      if (!src) return;
      opener.current = hit;
      setPhoto({ src, alt: hit.alt });
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('click', onClick);
    };
  }, []);

  useEffect(() => {
    if (!photo) return;
    const lenis = getLenis();
    lenis?.stop();
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setPhoto(null);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      lenis?.start();
      opener.current?.focus?.();
    };
  }, [photo]);

  if (!photo) return null;

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={photo.alt || 'Photo'} onClick={() => setPhoto(null)}>
      <button ref={closeBtn} type="button" className="lightbox__close" aria-label="Close photo" onClick={() => setPhoto(null)}>
        <X size={22} aria-hidden="true" />
      </button>
      <img
        className="lightbox__img"
        src={photo.src}
        alt={photo.alt}
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
}
