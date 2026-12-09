import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarDays,
  Coffee,
  Gem,
  Gift,
  Heart,
  HeartHandshake,
  SlidersHorizontal,
} from 'lucide-react';
import { Seo } from '../components/Seo';
import { useSiteAnimations } from '../motion/useSiteAnimations';
import { images } from '../data/assets';
import { featuredDrinks } from '../data/featured';
import { DrinkCards, MomentsCarousel } from '../components/Blocks';

const eventTypes = [
  { icon: <HeartHandshake size={22} />, label: 'Weddings' },
  { icon: <CalendarDays size={22} />, label: 'Private Events' },
  { icon: <Gift size={22} />, label: 'Gatherings' },
  { icon: <Gem size={22} />, label: 'Brand Activations' },
];

const features = [
  { icon: <Coffee size={22} />, title: 'Premium Drinks', text: 'Specialty coffee, ceremonial-grade matcha, and unique Catcha creations.' },
  { icon: <SlidersHorizontal size={22} />, title: 'Customizable Bars', text: 'Tailored menus and setups to match your theme, style, and guest experience.' },
  { icon: <Heart size={22} />, title: 'Memorable Moments', text: 'More than drinks — we create an experience your guests will remember.' },
];

export function Home() {
  const ref = useRef<HTMLDivElement>(null);
  useSiteAnimations(ref);

  return (
    <div ref={ref} className="home">
      <Seo
        title="Catcha | Coffee & Matcha Catering"
        description="Catcha Coffee & Matcha: specialty coffee, premium matcha and bespoke beverage catering for weddings, private events, gatherings and brand activations."
      />

      {/* 01 Hero — full-bleed photo, pink fade, script headline, wavy cream edge with a matcha ribbon */}
      <section className="h-hero" aria-labelledby="hero-title">
        <div className="h-hero__media" aria-hidden="true">
          <img data-zoom src={images.heroMatchaPour} alt="" width={1080} height={1350} />
        </div>
        <div className="h-hero__fade" aria-hidden="true" />

        <div className="container h-hero__inner">
          <div className="h-hero__copy">
            <h1 id="hero-title" className="h-hero__title">
              <span data-intro className="h-hero__l1">
                Good sips.
              </span>
              <span data-intro className="h-hero__l2">
                <span className="script">Better</span>
                <span className="h-hero__moments">moments.</span>
              </span>
            </h1>
            <p data-intro className="h-hero__lead">
              Specialty coffee, premium matcha, and bespoke beverage catering for your everyday rituals and life's biggest
              celebrations.
            </p>
            <div data-intro className="h-hero__actions">
              <Link className="btn btn--sm" to="/menu-services#menu">
                Explore the Menu <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link className="btn btn--sm btn--outline" to="/contact#inquiry">
                Book for Your Event
              </Link>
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
          <g clipPath="url(#ribbon)">
            <image href={images.matchaTexture} x="900" y="-120" width="560" height="420" preserveAspectRatio="xMidYMid slice" />
          </g>
        </svg>
      </section>

      {/* 02 Story */}
      <section className="h-story" aria-labelledby="story-title">
        <div className="h-story__cup" data-spin>
          <img src={images.icedMatchaTop} alt="Iced matcha from above" width={1080} height={1080} />
        </div>
        <div className="container h-story__grid">
          <div className="h-story__head" data-reveal>
            <span className="eyebrow">The Catcha Story</span>
            <h2 id="story-title">
              More than drinks —
              <br />
              it's a <span className="script">Catcha moment.</span>
            </h2>
          </div>
          <span className="v-rule" aria-hidden="true" />
          <p className="h-story__text" data-reveal>
            Catcha Coffee &amp; Matcha is a lifestyle beverage brand that brings together quality coffee, premium matcha, and a
            curated beverage experience — from daily indulgence to unforgettable events.
          </p>
          <Link to="/about" className="circle-btn" aria-label="Read the Catcha story" data-reveal>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 03 Featured drinks */}
      <section className="h-drinks" aria-labelledby="drinks-title">
        <div className="container">
          <div className="h-drinks__head">
            <div data-reveal>
              <span className="eyebrow">Signature Sips</span>
              <h2 id="drinks-title">Our Featured Drinks</h2>
            </div>
            <Link className="text-link" to="/menu-services#menu" data-reveal>
              View Full Menu <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <DrinkCards drinks={featuredDrinks} />
        </div>
      </section>

      {/* 04 Event catering — blob photo left, copy centre, pill photo right */}
      <section className="h-events" aria-labelledby="events-title">
        <div className="h-events__left" data-slide="left">
          <img src={images.eventGuestsMatcha} alt="Guests holding Catcha matcha drinks at a wedding" loading="lazy" />
        </div>
        <div className="h-events__copy">
          <span className="eyebrow" data-reveal>
            Event Catering
          </span>
          <h2 id="events-title" data-reveal>
            <em>A Beverage Bar</em>
            <br />
            <em>for Life's Special Events</em>
          </h2>
          <p data-reveal>
            Elevate your celebration with a customized Catcha coffee &amp; matcha bar. Perfect for weddings, private events, brand
            activations, and gatherings.
          </p>
          <ul className="h-events__types" data-stagger>
            {eventTypes.map((t) => (
              <li key={t.label}>
                <span className="h-events__icon">{t.icon}</span>
                {t.label}
              </li>
            ))}
          </ul>
          <div data-reveal>
            <Link className="btn btn--sm" to="/contact#inquiry">
              Inquire for Your Event <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="h-events__right" data-slide="right">
          <img src={images.coffeePour} alt="Coffee poured over milk and ice from a pink espresso machine" loading="lazy" />
        </div>
      </section>

      {/* 05 Catcha in moments — tilted photo carousel */}
      <MomentsCarousel />

      {/* 06 Experience */}
      <section className="h-exp" aria-labelledby="exp-title">
        <div className="container h-exp__grid">
          <div data-reveal>
            <span className="eyebrow">The Catcha Experience</span>
            <h2 id="exp-title">
              Coffee &amp; Matcha,
              <br />
              <em>Curated for Every Occasion.</em>
            </h2>
          </div>
          <span className="v-rule" aria-hidden="true" />
          <ul className="h-exp__list" data-stagger>
            {features.map((f) => (
              <li key={f.title}>
                <span className="h-exp__icon">{f.icon}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 07 CTA — matcha swirl band */}
      <section className="h-cta" aria-labelledby="cta-title">
        <img className="h-cta__bg" data-parallax="0.08" src={images.matchaTexture} alt="" aria-hidden="true" loading="lazy" />
        <svg className="h-cta__edge" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0 L1440 0 L1440 22 C1160 52 900 10 620 30 C380 48 180 20 0 40 Z" fill="var(--cream)" />
        </svg>
        <div className="container h-cta__inner">
          <h2 id="cta-title" data-reveal>
            Let's Make Your Event
            <br />
            <span className="script">Extra Special.</span>
          </h2>
          <div data-reveal>
            <Link className="btn btn--white" to="/contact#inquiry">
              Request a Quote <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

