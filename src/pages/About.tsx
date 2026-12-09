import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Seo } from '../components/Seo';
import { Icon } from '../components/Icon';
import { Rich, lines } from '../components/Rich';
import { useSiteAnimations } from '../motion/useSiteAnimations';
import { useFeatures, useGallery, usePageSections } from '../wix/content';
import { imageUrl } from '../wix/media';

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  useSiteAnimations(ref);

  const { section } = usePageSections('about');
  const values = useFeatures('about-values');
  const team = useFeatures('about-team');
  const carePhotos = useGallery('about-care');
  const identity = useGallery('about-identity');

  const hero = section('hero');
  const story = section('story');
  const mission = section('mission');
  const vision = section('vision');
  const valuesSection = section('values');
  const care = section('care');
  const events = section('events');
  const teamSection = section('team');
  const identitySection = section('identity');
  const cta = section('cta');

  const heroLines = lines(hero.heading);
  const [quote, attribution] = (teamSection.aside ?? '').split('|');

  return (
    <div ref={ref} className="home about">
      <Seo title={hero.seoTitle} description={hero.seoDescription} />

      {/* 01 Hero — same full-bleed treatment as Home */}
      <section className="h-hero" aria-labelledby="about-title">
        <div className="h-hero__media" aria-hidden="true">
          {imageUrl(hero.image) && <img data-zoom src={imageUrl(hero.image)!} alt="" width={1080} height={1350} />}
        </div>
        <div className="h-hero__fade" aria-hidden="true" />

        <div className="container h-hero__inner">
          <div className="h-hero__copy">
            {hero.eyebrow && (
              <span className="eyebrow" data-intro>
                {hero.eyebrow}
              </span>
            )}
            <h1 id="about-title" className="h-hero__title">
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
                <a className="btn btn--sm" href={hero.ctaUrl}>
                  {hero.ctaLabel} <ArrowRight size={16} aria-hidden="true" />
                </a>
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
            <clipPath id="about-ribbon">
              <path d="M930 150 C1080 120 1220 60 1440 4 L1440 112 C1300 128 1150 150 930 150 Z" />
            </clipPath>
          </defs>
          <path d="M0 96 C220 70 420 132 700 122 C960 112 1180 70 1440 80 L1440 170 L0 170 Z" fill="var(--cream)" />
          {imageUrl(hero.image2) && (
            <g clipPath="url(#about-ribbon)">
              <image href={imageUrl(hero.image2)!} x="900" y="-120" width="560" height="420" preserveAspectRatio="xMidYMid slice" />
            </g>
          )}
        </svg>
      </section>

      {/* 02 Story */}
      <section className="h-story" id="story" aria-labelledby="story-title" style={{ scrollMarginTop: 120 }}>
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
            <a href={story.ctaUrl} className="circle-btn" aria-label={story.ctaLabel ?? 'See our values'} data-reveal>
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          )}
        </div>
      </section>

      {/* 03 Mission & vision */}
      <section className="a-mv" aria-labelledby="mission-title">
        <div className="a-mv__img" data-slide="left">
          {imageUrl(mission.image) && <img src={imageUrl(mission.image)!} alt={mission.imageAlt ?? ''} loading="lazy" />}
        </div>
        <div className="a-mv__cols">
          <div data-reveal>
            <span className="eyebrow">{mission.eyebrow}</span>
            <h2 id="mission-title">
              <Rich text={mission.heading} />
            </h2>
            <p>{mission.body}</p>
          </div>
          <span className="v-rule" aria-hidden="true" />
          <div data-reveal>
            <span className="eyebrow">{vision.eyebrow}</span>
            <h2>
              <Rich text={vision.heading} />
            </h2>
            <p>{vision.body}</p>
          </div>
        </div>
      </section>

      {/* 04 Values */}
      <section className="a-values" id="values" aria-labelledby="values-title">
        <div className="container">
          <div className="a-values__head">
            <div data-reveal>
              <span className="eyebrow">{valuesSection.eyebrow}</span>
              <h2 id="values-title">
                <Rich text={valuesSection.heading} />
              </h2>
            </div>
            <p data-reveal>{valuesSection.body}</p>
          </div>
          <ul className="a-values__grid" data-stagger>
            {values.map((v) => (
              <li key={v.title} className="a-value">
                <span className="a-value__icon">
                  <Icon name={v.icon} />
                </span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 05 Crafted with care */}
      <section className="a-care" aria-labelledby="care-title">
        <div className="container a-care__grid">
          <div>
            <span className="eyebrow" data-reveal>
              {care.eyebrow}
            </span>
            <h2 id="care-title" data-reveal>
              <Rich text={care.heading} />
            </h2>
            <p data-reveal>{care.body}</p>
            {care.ctaLabel && care.ctaUrl && (
              <div data-reveal>
                <Link className="btn btn--sm" to={care.ctaUrl}>
                  {care.ctaLabel} <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
          <div className="a-care__photos">
            {carePhotos.map((p, i) => (
              <div
                key={`${p.image ?? ''}${i}`}
                className={`a-care__photo${p.shape === 'tall' ? ' a-care__photo--tall' : ''}`}
                style={{ ['--tilt' as string]: `${p.tilt ?? 0}deg` }}
                data-rotate-in
              >
                <img src={imageUrl(p.image) ?? undefined} alt={p.imageAlt ?? ''} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 Events */}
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

      {/* 07 Team */}
      <section className="a-team" aria-labelledby="team-title">
        <div className="a-team__img" data-slide="left">
          {imageUrl(teamSection.image) && (
            <img src={imageUrl(teamSection.image)!} alt={teamSection.imageAlt ?? ''} loading="lazy" />
          )}
        </div>
        <div className="a-team__copy">
          <span className="eyebrow" data-reveal>
            {teamSection.eyebrow}
          </span>
          <h2 id="team-title" data-reveal>
            <Rich text={teamSection.heading} />
          </h2>
          <p data-reveal>{teamSection.body}</p>
          <ul className="a-team__list" data-stagger>
            {team.map((t) => (
              <li key={t.title}>
                <span className="a-team__icon">
                  <Icon name={t.icon} size={20} />
                </span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </li>
            ))}
          </ul>
        </div>
        {quote && (
          <blockquote className="a-quote" data-slide="right">
            <span className="a-quote__mark" aria-hidden="true">
              “
            </span>
            <p>{quote}</p>
            {attribution && <footer>{attribution}</footer>}
          </blockquote>
        )}
      </section>

      {/* 08 Identity */}
      <section className="a-identity" aria-labelledby="identity-title">
        <ul className="a-identity__photos" data-stagger>
          {identity.map((p, i) => (
            <li key={`${p.image ?? ''}${i}`} className={`a-identity__photo a-identity__photo--${p.shape ?? 'soft'}`}>
              <img src={imageUrl(p.image) ?? undefined} alt={p.imageAlt ?? ''} loading="lazy" />
            </li>
          ))}
        </ul>
        <div className="a-identity__copy" data-reveal>
          <span className="eyebrow">{identitySection.eyebrow}</span>
          <h2 id="identity-title">
            <Rich text={identitySection.heading} />
          </h2>
          <p>{identitySection.body}</p>
        </div>
      </section>

      {/* 09 CTA */}
      <section className="h-cta" aria-labelledby="about-cta">
        {imageUrl(cta.image) && (
          <img className="h-cta__bg" data-parallax="0.08" src={imageUrl(cta.image)!} alt="" aria-hidden="true" loading="lazy" />
        )}
        <svg className="h-cta__edge" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0 L1440 0 L1440 22 C1160 52 900 10 620 30 C380 48 180 20 0 40 Z" fill="var(--cream)" />
        </svg>
        <div className="container h-cta__inner">
          <h2 id="about-cta" data-reveal>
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
