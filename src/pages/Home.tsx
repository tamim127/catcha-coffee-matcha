import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Seo } from '../components/Seo';
import { Icon } from '../components/Icon';
import { Rich, lines } from '../components/Rich';
import { useSiteAnimations } from '../motion/useSiteAnimations';
import { DrinkCards, MomentsCarousel } from '../components/Blocks';
import { useContent, useEventTypes, useFeatures, usePageSections } from '../wix/content';
import { imageUrl } from '../wix/media';

export function Home() {
  const ref = useRef<HTMLDivElement>(null);
  useSiteAnimations(ref);

  const { section } = usePageSections('home');
  const { drinks } = useContent().content;
  const eventTypes = useEventTypes('home');
  const features = useFeatures('home-experience');

  const hero = section('hero');
  const story = section('story');
  const drinksSection = section('drinks');
  const events = section('events');
  const moments = section('moments');
  const exp = section('experience');
  const cta = section('cta');

  const heroLines = lines(hero.heading);
  const featured = drinks.filter((d) => d.featured !== false);

  return (
    <div ref={ref} className="home">
      <Seo title={hero.seoTitle} description={hero.seoDescription} />

      {/* 01 Hero — full-bleed photo, pink fade, script headline, wavy cream edge with a matcha ribbon */}
      <section className="h-hero" aria-labelledby="hero-title">
        <div className="h-hero__media" aria-hidden="true">
          {imageUrl(hero.image) && <img data-zoom src={imageUrl(hero.image)!} alt="" width={1080} height={1350} />}
        </div>
        <div className="h-hero__fade" aria-hidden="true" />

        <div className="container h-hero__inner">
          <div className="h-hero__copy">
            <h1 id="hero-title" className="h-hero__title">
              {heroLines.map((line, i) => (
                <span key={i} data-intro className={i === 0 ? 'h-hero__l1' : 'h-hero__l2'}>
                  {line}
                </span>
              ))}
            </h1>
            <p data-intro className="h-hero__lead">
              {hero.body}
            </p>
            <div data-intro className="h-hero__actions">
              {hero.ctaLabel && hero.ctaUrl && (
                <Link className="btn btn--sm" to={hero.ctaUrl}>
                  {hero.ctaLabel} <ArrowRight size={16} aria-hidden="true" />
                </Link>
              )}
              {hero.ctaLabel2 && hero.ctaUrl2 && (
                <Link className="btn btn--sm btn--outline" to={hero.ctaUrl2}>
                  {hero.ctaLabel2}
                </Link>
              )}
            </div>
          </div>

          <ul className="h-hero__labels" aria-label="What we do" data-stagger>
            <li aria-hidden="true" className="dash" />
            <li>Coffee</li>
            <li>Matcha</li>
            <li>Events</li>
            <li>Catering</li>
            <li aria-hidden="true" className="dash" />
          </ul>
        </div>

        <svg className="h-hero__edge" viewBox="0 0 1440 170" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <clipPath id="ribbon">
              <path d="M930 150 C1080 120 1220 60 1440 4 L1440 112 C1300 128 1150 150 930 150 Z" />
            </clipPath>
          </defs>
          <path d="M0 96 C220 70 420 132 700 122 C960 112 1180 70 1440 80 L1440 170 L0 170 Z" fill="var(--cream)" />
          {imageUrl(hero.image2) && (
            <g clipPath="url(#ribbon)">
              <image href={imageUrl(hero.image2)!} x="900" y="-120" width="560" height="420" preserveAspectRatio="xMidYMid slice" />
            </g>
          )}
        </svg>
      </section>

      {/* 02 Story */}
      <section className="h-story" aria-labelledby="story-title">
        {imageUrl(story.image) && (
          <div className="h-story__cup" data-spin>
            <img src={imageUrl(story.image)!} alt={story.imageAlt ?? ''} width={1080} height={1080} />
          </div>
        )}
        <div className="container h-story__grid">
          <div className="h-story__head" data-reveal>
            <span className="eyebrow">{story.eyebrow}</span>
            <h2 id="story-title">
              <Rich text={story.heading} />
            </h2>
          </div>
          <span className="v-rule" aria-hidden="true" />
          <p className="h-story__text" data-reveal>
            {story.body}
          </p>
          {story.ctaUrl && (
            <Link to={story.ctaUrl} className="circle-btn" aria-label={story.ctaLabel ?? 'Read the Catcha story'} data-reveal>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          )}
        </div>
      </section>

      {/* 03 Featured drinks */}
      <section className="h-drinks" aria-labelledby="drinks-title">
        <div className="container">
          <div className="h-drinks__head">
            <div data-reveal>
              <span className="eyebrow">{drinksSection.eyebrow}</span>
              <h2 id="drinks-title">
                <Rich text={drinksSection.heading} />
              </h2>
            </div>
            {drinksSection.ctaLabel && drinksSection.ctaUrl && (
              <Link className="text-link" to={drinksSection.ctaUrl} data-reveal>
                {drinksSection.ctaLabel} <ArrowRight size={16} aria-hidden="true" />
              </Link>
            )}
          </div>
          <DrinkCards drinks={featured} />
        </div>
      </section>

      {/* 04 Event catering — blob photo left, copy centre, pill photo right */}
      <section className="h-events" aria-labelledby="events-title">
        <div className="h-events__left" data-slide="left">
          {imageUrl(events.image) && <img src={imageUrl(events.image)!} alt={events.imageAlt ?? ''} loading="lazy" />}
        </div>
        <div className="h-events__copy">
          <span className="eyebrow" data-reveal>
            {events.eyebrow}
          </span>
          <h2 id="events-title" data-reveal>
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

      {/* 05 Catcha in moments — tilted photo carousel */}
      <MomentsCarousel title={moments.heading ?? 'Catcha in Moments'} />

      {/* 06 Experience */}
      <section className="h-exp" aria-labelledby="exp-title">
        <div className="container h-exp__grid">
          <div data-reveal>
            <span className="eyebrow">{exp.eyebrow}</span>
            <h2 id="exp-title">
              <Rich text={exp.heading} />
            </h2>
          </div>
          <span className="v-rule" aria-hidden="true" />
          <ul className="h-exp__list" data-stagger>
            {features.map((f) => (
              <li key={f.title}>
                <span className="h-exp__icon">
                  <Icon name={f.icon} />
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 07 CTA — matcha swirl band */}
      <section className="h-cta" aria-labelledby="cta-title">
        {imageUrl(cta.image) && (
          <img className="h-cta__bg" data-parallax="0.08" src={imageUrl(cta.image)!} alt="" aria-hidden="true" loading="lazy" />
        )}
        <svg className="h-cta__edge" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0 L1440 0 L1440 22 C1160 52 900 10 620 30 C380 48 180 20 0 40 Z" fill="var(--cream)" />
        </svg>
        <div className="container h-cta__inner">
          <h2 id="cta-title" data-reveal>
            <Rich text={cta.heading} />
          </h2>
          {cta.ctaLabel && cta.ctaUrl && (
            <div data-reveal>
              <Link className="btn btn--white" to={cta.ctaUrl}>
                {cta.ctaLabel} <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
