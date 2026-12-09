import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Seo } from '../components/Seo';
import { Icon } from '../components/Icon';
import { Rich, lines } from '../components/Rich';
import { CtaBand, DrinkCards, PhotoHero } from '../components/Blocks';
import { useSiteAnimations } from '../motion/useSiteAnimations';
import { useContent, useEventTypes, useFeatures, useGallery, usePageSections } from '../wix/content';
import { imageUrl } from '../wix/media';

export function MenuServices() {
  const ref = useRef<HTMLDivElement>(null);
  useSiteAnimations(ref);

  const { section } = usePageSections('menu');
  const { drinks: allDrinks, menuCollections } = useContent().content;
  const eventTypes = useEventTypes('menu');
  const packages = useFeatures('menu-packages');
  const gallery = useGallery('menu-gallery');

  const hero = section('hero');
  const collectionsSection = section('collections');
  const drinksSection = section('drinks');
  const events = section('events');
  const packagesSection = section('packages');
  const gallerySection = section('gallery');
  const cta = section('cta');

  const [filter, setFilter] = useState<string | null>(null);
  const drinks = useMemo(
    () => (filter ? allDrinks.filter((d) => d.category === filter) : allDrinks),
    [filter, allDrinks],
  );

  const heroLines = lines(hero.heading);

  return (
    <div ref={ref} className="home menu">
      <Seo title={hero.seoTitle} description={hero.seoDescription} />

      {/* 01 Hero */}
      <PhotoHero
        titleId="menu-title"
        image={imageUrl(hero.image)}
        ribbonImage={imageUrl(hero.image2)}
        imagePosition="50% 75%"
        title={
          <>
            {heroLines.map((line, i) => (
              <span key={i} data-intro className={i === 0 ? 'h-hero__l1' : 'h-hero__l2'}>
                {line}
              </span>
            ))}
          </>
        }
        lead={hero.body}
        actions={
          <>
            {hero.ctaLabel && hero.ctaUrl && (
              <a className="btn btn--sm" href={hero.ctaUrl}>
                {hero.ctaLabel} <ArrowRight size={16} aria-hidden="true" />
              </a>
            )}
            {hero.ctaLabel2 && hero.ctaUrl2 && (
              <a className="btn btn--sm btn--outline" href={hero.ctaUrl2}>
                {hero.ctaLabel2}
              </a>
            )}
          </>
        }
      />

      {/* 02 Collections */}
      <section className="m-collections" aria-labelledby="collections-title">
        <div className="container">
          <div className="m-intro">
            <div data-reveal>
              <span className="eyebrow">{collectionsSection.eyebrow}</span>
              <h2 id="collections-title">
                <Rich text={collectionsSection.heading} />
              </h2>
            </div>
            <span className="v-rule" aria-hidden="true" />
            <p data-reveal>{collectionsSection.body}</p>
            {collectionsSection.ctaUrl && (
              <a href={collectionsSection.ctaUrl} className="circle-btn" aria-label="Go to featured drinks" data-reveal>
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            )}
          </div>
          <ul className="m-collections__grid" data-stagger>
            {menuCollections.map((c) => (
              <li key={c.category}>
                <a
                  href="#menu"
                  className={`collection-card collection-card--${c.tone ?? 'pink'}`}
                  onClick={() => setFilter(c.category ?? null)}
                  aria-label={`${c.kicker ?? ''}: show these drinks`}
                >
                  <img src={imageUrl(c.image) ?? undefined} alt="" loading="lazy" />
                  <span className="collection-card__body">
                    <span className="collection-card__kicker">{c.kicker}</span>
                    <span className="collection-card__title">
                      {c.titleTop}
                      {c.titleBottom && (
                        <>
                          <br />
                          {c.titleBottom}
                        </>
                      )}
                    </span>
                    <span className="collection-card__text">{c.text}</span>
                  </span>
                  <span className="collection-card__go" aria-hidden="true">
                    <ArrowRight size={14} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 03 Featured drinks */}
      <section className="h-drinks" id="menu" aria-labelledby="featured-title" style={{ scrollMarginTop: 40 }}>
        <div className="container">
          <div className="h-drinks__head">
            <div data-reveal>
              <span className="eyebrow">{drinksSection.eyebrow}</span>
              <h2 id="featured-title">
                <Rich text={drinksSection.heading} />
              </h2>
            </div>
            {filter ? (
              <button type="button" className="text-link text-link--btn" onClick={() => setFilter(null)}>
                Show all drinks <ArrowRight size={16} aria-hidden="true" />
              </button>
            ) : (
              drinksSection.ctaLabel &&
              drinksSection.ctaUrl && (
                <Link className="text-link" to={drinksSection.ctaUrl} data-reveal>
                  {drinksSection.ctaLabel} <ArrowRight size={16} aria-hidden="true" />
                </Link>
              )
            )}
          </div>
          <DrinkCards drinks={drinks} />
        </div>
      </section>

      {/* 04 Event catering */}
      <section className="h-events" id="services" aria-labelledby="services-title" style={{ scrollMarginTop: 40 }}>
        <div className="h-events__left" data-slide="left">
          {imageUrl(events.image) && <img src={imageUrl(events.image)!} alt={events.imageAlt ?? ''} loading="lazy" />}
        </div>
        <div className="h-events__copy">
          <span className="eyebrow" data-reveal>
            {events.eyebrow}
          </span>
          <h2 id="services-title" data-reveal>
            <Rich text={events.heading} />
          </h2>
          <p data-reveal>{events.body}</p>
          <ul className="h-events__types" data-stagger>
            {eventTypes.map((t) => (
              <li key={t.label}>
                <span className="h-events__icon">
                  <Icon name={t.icon} />
                </span>
                {t.label}
              </li>
            ))}
          </ul>
          {events.ctaLabel && events.ctaUrl && (
            <div data-reveal>
              <Link className="btn btn--sm" to={events.ctaUrl}>
                {events.ctaLabel} <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
        <div className="h-events__right" data-slide="right">
          {imageUrl(events.image2) && <img src={imageUrl(events.image2)!} alt={events.image2Alt ?? ''} loading="lazy" />}
        </div>
      </section>

      {/* 05 Service packages */}
      <section className="m-packages" aria-labelledby="packages-title">
        <div className="container m-packages__grid">
          <div>
            <span className="eyebrow" data-reveal>
              {packagesSection.eyebrow}
            </span>
            <h2 id="packages-title" data-reveal>
              <Rich text={packagesSection.heading} />
            </h2>
            <p data-reveal>{packagesSection.body}</p>
            {packagesSection.ctaLabel && packagesSection.ctaUrl && (
              <div data-reveal>
                <Link className="btn btn--sm" to={packagesSection.ctaUrl}>
                  {packagesSection.ctaLabel} <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
          <ul className="m-packages__card" data-stagger>
            {packages.map((p) => (
              <li key={p.title}>
                <span className="m-packages__icon">
                  <Icon name={p.icon} />
                </span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <svg className="m-packages__ribbon" viewBox="0 0 300 400" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <clipPath id="pkg-ribbon">
              <path d="M300 0 C200 60 150 140 190 230 C220 300 180 360 120 400 L300 400 Z" />
            </clipPath>
          </defs>
          {imageUrl(packagesSection.image) && (
            <g clipPath="url(#pkg-ribbon)">
              <image
                href={imageUrl(packagesSection.image)!}
                x="0"
                y="0"
                width="300"
                height="400"
                preserveAspectRatio="xMidYMid slice"
              />
            </g>
          )}
        </svg>
      </section>

      {/* 06 Gallery + experience */}
      <section className="m-gallery" aria-labelledby="gallery-title">
        <ul className="m-gallery__photos" data-stagger>
          {gallery.map((g, i) => (
            <li key={`${g.image ?? ''}${i}`} className="m-gallery__photo" style={{ ['--tilt' as string]: `${g.tilt ?? 0}deg` }}>
              <img src={imageUrl(g.image) ?? undefined} alt={g.imageAlt ?? ''} loading="lazy" />
            </li>
          ))}
        </ul>
        <div className="m-gallery__copy" data-reveal>
          <span className="eyebrow">{gallerySection.eyebrow}</span>
          <h2 id="gallery-title">
            <Rich text={gallerySection.heading} />
          </h2>
          {gallerySection.ctaUrl && (
            <Link to={gallerySection.ctaUrl} className="circle-btn" aria-label="About the Catcha experience">
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          )}
        </div>
      </section>

      {/* 07 CTA */}
      <CtaBand
        titleId="menu-cta"
        title={<Rich text={cta.heading} />}
        to={cta.ctaUrl ?? '/contact.html#inquiry'}
        label={cta.ctaLabel ?? ''}
        background={imageUrl(cta.image)}
      />
    </div>
  );
}
