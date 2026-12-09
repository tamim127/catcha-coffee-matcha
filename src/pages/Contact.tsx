import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { Seo } from '../components/Seo';
import { Icon } from '../components/Icon';
import { Rich, lines } from '../components/Rich';
import { InquiryForm } from '../components/InquiryForm';
import { CtaBand, MomentsCarousel, PhotoHero } from '../components/Blocks';
import { useSiteAnimations } from '../motion/useSiteAnimations';
import { useContent, useFeatures, usePageSections, useSettings } from '../wix/content';
import { imageUrl } from '../wix/media';

export function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  useSiteAnimations(ref);

  const { section } = usePageSections('contact');
  const { faqs, occasions } = useContent().content;
  const steps = useFeatures('contact-steps');
  const settings = useSettings();

  const hero = section('hero');
  const form = section('form');
  const touch = section('touch');
  const process = section('process');
  const occasionsSection = section('occasions');
  const faqSection = section('faq');
  const moments = section('moments');
  const cta = section('cta');

  const heroLines = lines(hero.heading);

  return (
    <div ref={ref} className="home contact">
      <Seo title={hero.seoTitle} description={hero.seoDescription} />

      {/* 01 Hero */}
      <PhotoHero
        titleId="contact-title"
        image={imageUrl(hero.image)}
        ribbonImage={imageUrl(hero.image2)}
        imagePosition="50% 55%"
        labels={false}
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
              <Link className="btn btn--sm btn--outline" to={hero.ctaUrl2}>
                {hero.ctaLabel2}
              </Link>
            )}
          </>
        }
      />

      {/* 02 Form */}
      <section className="c-form" id="inquiry" aria-labelledby="inquiry-title" style={{ scrollMarginTop: 40 }}>
        <div className="container c-form__grid">
          <div className="c-form__img" data-clip>
            {imageUrl(form.image) && <img src={imageUrl(form.image)!} alt={form.imageAlt ?? ''} loading="lazy" />}
          </div>

          <div className="c-form__card" data-reveal>
            <span className="eyebrow">{form.eyebrow}</span>
            <h2 id="inquiry-title">
              <Rich text={form.heading} />
            </h2>
            <p className="c-form__intro">{form.body}</p>
            <InquiryForm />
          </div>

          <aside className="c-touch" aria-labelledby="touch-title" data-reveal>
            <span className="eyebrow">{touch.eyebrow}</span>
            <h2 id="touch-title">
              <Rich text={touch.heading} />
            </h2>
            <ul className="c-touch__list">
              {settings.email && (
                <li>
                  <span className="c-touch__icon">
                    <Mail size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <strong>Email Us</strong>
                    <a href={`mailto:${settings.email}`}>{settings.email}</a>
                  </span>
                </li>
              )}
              {settings.phone && (
                <li>
                  <span className="c-touch__icon">
                    <Phone size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <strong>Call Us</strong>
                    <a href={`tel:${settings.phone.replace(/\s/g, '')}`}>{settings.phone}</a>
                  </span>
                </li>
              )}
              {settings.location && (
                <li>
                  <span className="c-touch__icon">
                    <MapPin size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <strong>Visit Us</strong>
                    {settings.location}
                  </span>
                </li>
              )}
              {settings.instagramUrl && (
                <li>
                  <span className="c-touch__icon">
                    <Instagram size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <strong>Chat on Instagram</strong>
                    {touch.body}
                  </span>
                </li>
              )}
            </ul>
            {settings.instagramUrl && (
              <>
                <a className="c-touch__btn" href={settings.instagramUrl} target="_blank" rel="noopener noreferrer">
                  <Instagram size={16} aria-hidden="true" /> {touch.ctaLabel ?? 'Message Us on Instagram'}{' '}
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <div className="c-touch__follow">
                  <span>Follow Us</span>
                  <a
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${settings.brandName ?? 'Catcha'} on Instagram`}
                  >
                    <Instagram size={18} aria-hidden="true" />
                  </a>
                </div>
              </>
            )}
          </aside>
        </div>
      </section>

      {/* 03 Process */}
      <section className="c-process" aria-labelledby="process-title">
        <div className="container c-process__grid">
          <div data-reveal>
            <span className="eyebrow">{process.eyebrow}</span>
            <h2 id="process-title">
              <Rich text={process.heading} />
            </h2>
            <p>{process.body}</p>
          </div>
          <ol className="c-steps" data-stagger>
            {steps.map((s) => (
              <li key={s.title}>
                <span className="c-steps__icon">
                  <Icon name={s.icon} size={26} />
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 04 Occasions */}
      <section className="c-occasions" aria-labelledby="occasions-title">
        <div className="container">
          <div className="c-occasions__head">
            <div data-reveal>
              <span className="eyebrow">{occasionsSection.eyebrow}</span>
              <h2 id="occasions-title">
                <Rich text={occasionsSection.heading} />
              </h2>
            </div>
            <p data-reveal>{occasionsSection.body}</p>
            {occasionsSection.ctaLabel && occasionsSection.ctaUrl && (
              <div data-reveal>
                <Link className="btn btn--sm btn--outline" to={occasionsSection.ctaUrl}>
                  {occasionsSection.ctaLabel} <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        </div>
        <ul className="c-occasions__grid" data-stagger>
          {occasions.map((o) => (
            <li key={o.title}>
              <Link to={o.link ?? '/menu-services.html#services'} className="occasion">
                <img src={imageUrl(o.image) ?? undefined} alt="" loading="lazy" />
                <span className="occasion__icon">
                  <Icon name={o.icon} size={18} />
                </span>
                <span className="occasion__body">
                  <span className="occasion__title">{o.title}</span>
                  <span className="occasion__text">{o.text}</span>
                </span>
                <span className="occasion__go" aria-hidden="true">
                  <ArrowRight size={16} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 05 FAQ */}
      <section className="c-faq" aria-labelledby="faq-title">
        <div className="container c-faq__grid">
          <div data-reveal>
            <span className="eyebrow">{faqSection.eyebrow}</span>
            <h2 id="faq-title">
              <Rich text={faqSection.heading} />
            </h2>
            <p>{faqSection.body}</p>
          </div>
          <span className="v-rule" aria-hidden="true" />
          <div className="c-faq__list" data-stagger>
            {faqs.map((f, i) => (
              <details key={f.question} open={i === 0}>
                <summary>{f.question}</summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 06 Carousel */}
      <MomentsCarousel title={moments.heading ?? 'Catcha in Moments'} showTitle={false} />

      {/* 07 CTA */}
      <CtaBand
        titleId="contact-cta"
        title={<Rich text={cta.heading} />}
        aside={cta.aside}
        to={cta.ctaUrl ?? '/contact.html#inquiry'}
        label={cta.ctaLabel ?? ''}
        background={imageUrl(cta.image)}
      />
    </div>
  );
}
