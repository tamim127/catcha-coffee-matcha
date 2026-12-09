import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { images } from '../data/assets';
import { momentPhotos, type FeaturedDrink } from '../data/featured';

/* Full-bleed photo hero with pink fade, side labels and a wavy cream edge with a matcha ribbon. */
export function PhotoHero({
  titleId,
  image,
  imagePosition = '50% 40%',
  eyebrow,
  title,
  lead,
  actions,
  labels = true,
}: {
  titleId: string;
  image: string;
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
        <img data-zoom src={image} alt="" style={{ objectPosition: imagePosition }} />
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
        <g clipPath={`url(#${clipId})`}>
          <image href={images.matchaTexture} x="900" y="-120" width="560" height="420" preserveAspectRatio="xMidYMid slice" />
        </g>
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
}: {
  titleId: string;
  title: ReactNode;
  aside?: ReactNode;
  to: string;
  label: string;
}) {
  return (
    <section className="h-cta" aria-labelledby={titleId}>
      <img className="h-cta__bg" data-parallax="0.08" src={images.matchaTexture} alt="" aria-hidden="true" loading="lazy" />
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
        <div data-reveal>
          <Link className="btn btn--white" to={to}>
            {label} <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* Six tall drink cards. */
export function DrinkCards({ drinks }: { drinks: FeaturedDrink[] }) {
  return (
    <ul className="h-drinks__grid" data-stagger aria-live="polite">
      {drinks.map((d) => (
        <li key={d.label + d.name}>
          <article className={`drink drink--${d.tone}`}>
            <img src={d.img} alt={d.alt} loading="lazy" />
            <div className="drink__title">
              <span className="drink__label">{d.label}</span>
              <h3>{d.name}</h3>
            </div>
            <Link to="/contact#inquiry" className="drink__add" aria-label={`Ask about ${d.label} ${d.name}`}>
              <Plus size={16} aria-hidden="true" />
            </Link>
          </article>
        </li>
      ))}
    </ul>
  );
}

/* Tilted photo carousel with arrows and a progress bar. */
export function MomentsCarousel({ title = 'Catcha in Moments', showTitle = true }: { title?: string; showTitle?: boolean }) {
  const track = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState(0);
  const titleId = `moments-${useId().replace(/:/g, '')}`;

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
  }, []);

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
          {momentPhotos.map((m, i) => (
            <li key={m.src + i} className="polaroid" style={{ ['--tilt' as string]: `${tilts[i % tilts.length]}deg` }}>
              <img src={m.src} alt={m.alt} loading="lazy" />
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
