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
    const onClick = (e: MouseEvent) => {
      const img = (e.target as HTMLElement).closest<HTMLImageElement>('main img');
      if (!img || img.closest(SKIP)) return;
      const src = img.currentSrc || img.src;
      if (!src) return;
      opener.current = img;
      setPhoto({ src, alt: img.alt });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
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
