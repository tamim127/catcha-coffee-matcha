import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { useContent } from '../wix/content';
import { imageUrl } from '../wix/media';
import type { Drink, Moment } from '../wix/types';

/* Full-bleed photo hero with pink fade, side labels and a wavy cream edge with a matcha ribbon. */
export function PhotoHero({
  titleId,
  image,
  ribbonImage,
  imagePosition = '50% 40%',
  eyebrow,
  title,
  lead,
  actions,
  labels = true,
}: {
  titleId: string;
  image?: string | null;
  ribbonImage?: string | null;
  imagePosition?: string;
  eyebrow?: string;
  title: ReactNode;
  lead: ReactNode;
  actions: ReactNode;
  labels?: boolean;
}) {
  const clipId = `ribbon-${useId().replace(/:/g, '')}`;
  return (
    <section className="h-hero" aria-labelledby={titleId}>
      <div className="h-hero__media" aria-hidden="true">
        {image && <img data-zoom src={image} alt="" style={{ objectPosition: imagePosition }} />}
      </div>
      <div className="h-hero__fade" aria-hidden="true" />

      <div className="container h-hero__inner">
        <div className="h-hero__copy">
          {eyebrow && (
            <span className="eyebrow" data-intro>
              {eyebrow}
            </span>
          )}
          <h1 id={titleId} className="h-hero__title">
            {title}
          </h1>
          <p data-intro className="h-hero__lead">
            {lead}
          </p>
          <div data-intro className="h-hero__actions">
            {actions}
          </div>
        </div>

        {labels && (
          <ul className="h-hero__labels" aria-label="What we do" data-stagger>
            <li aria-hidden="true" className="dash" />
            <li>Coffee</li>
            <li>Matcha</li>
            <li>Events</li>
            <li>Catering</li>
            <li aria-hidden="true" className="dash" />
          </ul>
        )}
      </div>

      <svg className="h-hero__edge" viewBox="0 0 1440 170" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <clipPath id={clipId}>
            <path d="M930 150 C1080 120 1220 60 1440 4 L1440 112 C1300 128 1150 150 930 150 Z" />
          </clipPath>
        </defs>
        <path d="M0 96 C220 70 420 132 700 122 C960 112 1180 70 1440 80 L1440 170 L0 170 Z" fill="var(--cream)" />
        {ribbonImage && (
          <g clipPath={`url(#${clipId})`}>
            <image href={ribbonImage} x="900" y="-120" width="560" height="420" preserveAspectRatio="xMidYMid slice" />
          </g>
        )}
      </svg>
    </section>
  );
}

/* Green matcha-swirl closing band. */
export function CtaBand({
  titleId,
  title,
  aside,
  to,
  label,
  background,
}: {
  titleId: string;
  title: ReactNode;
  aside?: ReactNode;
  to: string;
  label: string;
  background?: string | null;
}) {
  return (
    <section className="h-cta" aria-labelledby={titleId}>
      {background && (
        <img className="h-cta__bg" data-parallax="0.08" src={background} alt="" aria-hidden="true" loading="lazy" />
      )}
      <svg className="h-cta__edge" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0 L1440 0 L1440 22 C1160 52 900 10 620 30 C380 48 180 20 0 40 Z" fill="var(--cream)" />
      </svg>
      <div className="container h-cta__inner">
        <h2 id={titleId} data-reveal>
          {title}
        </h2>
        {aside && (
          <>
            <span className="h-cta__rule" aria-hidden="true" />
            <p className="h-cta__aside" data-reveal>
              {aside}
            </p>
          </>
        )}
        {label && (
          <div data-reveal>
            <Link className="btn btn--white" to={to}>
              {label} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

/* Tall drink cards, straight from the Drinks collection. */
export function DrinkCards({ drinks }: { drinks: Drink[] }) {
  return (
    <ul className="h-drinks__grid" data-stagger aria-live="polite">
      {drinks.map((d, i) => (
        <li key={`${d.label ?? ''}${d.name ?? ''}${i}`}>
          <article className={`drink drink--${d.tone ?? 'cream'}`}>
            <img src={imageUrl(d.image) ?? undefined} alt={d.imageAlt ?? ''} loading="lazy" />
            <div className="drink__title">
              <span className="drink__label">{d.label}</span>
              <h3>{d.name}</h3>
            </div>
            <Link to="/contact.html#inquiry" className="drink__add" aria-label={`Ask about ${d.label ?? ''} ${d.name ?? ''}`.trim()}>
              <Plus size={16} aria-hidden="true" />
            </Link>
          </article>
        </li>
      ))}
    </ul>
  );
}

/* Tilted photo carousel with arrows and a progress bar. */
export function MomentsCarousel({
  title = 'Catcha in Moments',
  showTitle = true,
  photos,
}: {
  title?: string;
  showTitle?: boolean;
  photos?: Moment[];
}) {
  const track = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState(0);
  const titleId = `moments-${useId().replace(/:/g, '')}`;
  const fromCms = useContent().content.moments;
  const items = photos ?? fromCms;

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max > 0 ? el.scrollLeft / max : 0);
    };
    onScroll();
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [items.length]);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector('li');
    const w = card ? card.getBoundingClientRect().width + 20 : 240;
    el.scrollBy({ left: dir * w * 2, behavior: 'smooth' });
  };

  const tilts = [-4, 3, -2, 4, -3, 2, -4, 3, -2];

  return (
    <section className="h-moments" aria-labelledby={titleId}>
      <div className="container" hidden={!showTitle}>
        <span className="eyebrow" id={titleId} data-reveal>
          {title}
        </span>
      </div>
      <div className="h-moments__wrap" data-reveal>
        <button type="button" className="h-moments__nav h-moments__nav--prev" onClick={() => step(-1)} aria-label="Previous photos">
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
        <ul className="h-moments__track" ref={track}>
          {items.map((m, i) => (
            <li key={`${m.image ?? ''}${i}`} className="polaroid" style={{ ['--tilt' as string]: `${tilts[i % tilts.length]}deg` }}>
              <img src={imageUrl(m.image) ?? undefined} alt={m.imageAlt ?? ''} loading="lazy" />
            </li>
          ))}
        </ul>
        <button type="button" className="h-moments__nav h-moments__nav--next" onClick={() => step(1)} aria-label="Next photos">
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>
      <div className="h-moments__bar" aria-hidden="true">
        <span style={{ transform: `translateX(${progress * 300}%)` }} />
      </div>
    </section>
  );
}
