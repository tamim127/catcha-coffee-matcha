import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarCheck,
  ConciergeBell,
  Coffee,
  Gem,
  Heart,
  Lightbulb,
  Smile,
  Users,
} from 'lucide-react';
import { Seo } from '../components/Seo';
import { useSiteAnimations } from '../motion/useSiteAnimations';
import { images } from '../data/assets';

const values = [
  { icon: <Gem size={22} />, name: 'Quality', text: 'Premium ingredients, thoughtful craft, and consistent excellence.' },
  { icon: <Lightbulb size={22} />, name: 'Creativity', text: 'Inventive drinks, seasonal ideas, and beautiful presentation.' },
  { icon: <Smile size={22} />, name: 'Joy', text: 'Bringing happiness in the little moments, one cup at a time.' },
  { icon: <Users size={22} />, name: 'Connection', text: 'Creating spaces for people to gather, celebrate, and belong.' },
  { icon: <Heart size={22} />, name: 'Hospitality', text: 'Warm, attentive service that makes everyone feel valued and cared for.' },
];

const team = [
  { icon: <Coffee size={20} />, title: 'Attentive Service', text: 'Warm, professional, and detail-oriented.' },
  { icon: <ConciergeBell size={20} />, title: 'Beautiful Presentation', text: 'Drinks that look as good as they taste.' },
  { icon: <CalendarCheck size={20} />, title: 'Event-Ready', text: 'Reliable, flexible, and experienced in all types of gatherings.' },
];

const identity = [
  { src: images.icedMatchaTop, alt: 'Iced matcha from above', shape: 'round' },
  { src: images.coffeeTexture, alt: 'Iced coffee close-up', shape: 'soft' },
  { src: images.pinkCupGlove, alt: 'Matcha in a pink-lid Catcha cup', shape: 'soft' },
  { src: images.cottonCandyCup, alt: 'Pink cotton candy matcha', shape: 'soft' },
  { src: images.creamyMatchaCup, alt: 'Creamy matcha in a Catcha cup', shape: 'round' },
];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  useSiteAnimations(ref);

  return (
    <div ref={ref} className="home about">
      <Seo
        title="About Catcha | Coffee, Matcha & Memorable Experiences"
        description="Learn about Catcha, a coffee and matcha beverage experience brand that brings creativity, care and joy to gatherings and events."
      />

      {/* 01 Hero — same full-bleed treatment as Home */}
      <section className="h-hero" aria-labelledby="about-title">
        <div className="h-hero__media" aria-hidden="true">
          <img data-zoom src={images.heroMatchaPour} alt="" width={1080} height={1350} />
        </div>
        <div className="h-hero__fade" aria-hidden="true" />

        <div className="container h-hero__inner">
          <div className="h-hero__copy">
            <span className="eyebrow" data-intro>
              About Catcha
            </span>
            <h1 id="about-title" className="h-hero__title">
              <span data-intro className="h-hero__l1">
                About
              </span>
              <span data-intro className="script a-hero__script">
                Catcha
              </span>
            </h1>
            <p data-intro className="h-hero__lead">
              A beverage experience brand that brings together specialty coffee, premium matcha, and the art of creating
              memorable moments—one cup at a time.
            </p>
            <div data-intro className="h-hero__actions">
              <a className="btn btn--sm" href="#story">
                Explore Our Story <ArrowRight size={16} aria-hidden="true" />
              </a>
              <Link className="btn btn--sm btn--outline" to="/contact#inquiry">
                Inquire for Your Event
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
            <clipPath id="about-ribbon">
              <path d="M930 150 C1080 120 1220 60 1440 4 L1440 112 C1300 128 1150 150 930 150 Z" />
            </clipPath>
          </defs>
          <path d="M0 96 C220 70 420 132 700 122 C960 112 1180 70 1440 80 L1440 170 L0 170 Z" fill="var(--cream)" />
          <g clipPath="url(#about-ribbon)">
            <image href={images.matchaTexture} x="900" y="-120" width="560" height="420" preserveAspectRatio="xMidYMid slice" />
          </g>
        </svg>
      </section>

      {/* 02 Story */}
      <section className="h-story" id="story" aria-labelledby="story-title" style={{ scrollMarginTop: 120 }}>
        <div className="h-story__cup" data-spin>
          <img src={images.icedMatchaTop} alt="Iced matcha from above" width={1080} height={1080} />
        </div>
        <div className="container h-story__grid">
          <div className="h-story__head" data-reveal>
            <span className="eyebrow">The Catcha Story</span>
            <h2 id="story-title">
              More than drinks —
              <br />
              <span className="script">Catcha</span> <em>is a beverage experience brand.</em>
            </h2>
          </div>
          <span className="v-rule" aria-hidden="true" />
          <p className="h-story__text" data-reveal>
            Catcha Coffee &amp; Matcha was born from a love for exceptional drinks and meaningful gatherings. We craft coffee and
            matcha experiences that do more than refresh — they bring people together, elevate events, and turn everyday
            moments into something memorable.
          </p>
          <a href="#values" className="circle-btn" aria-label="See our values" data-reveal>
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* 03 Mission & vision */}
      <section className="a-mv" aria-labelledby="mission-title">
        <div className="a-mv__img" data-slide="left">
          <img src={images.coconutMatchaPour} alt="Matcha poured over fresh coconut halves" loading="lazy" />
        </div>
        <div className="a-mv__cols">
          <div data-reveal>
            <span className="eyebrow">Our Mission</span>
            <h2 id="mission-title">
              <em>To create exceptional coffee and matcha experiences</em>
            </h2>
            <p>
              through quality drinks, thoughtful presentation, and genuine hospitality that make every event and gathering
              more special.
            </p>
          </div>
          <span className="v-rule" aria-hidden="true" />
          <div data-reveal>
            <span className="eyebrow">Our Vision</span>
            <h2>
              <em>To be the go-to beverage experience brand</em>
            </h2>
            <p>
              for events and celebrations, known for our elevated drinks, distinctive pink-and-green identity, and the joy we
              bring to people and their moments.
            </p>
          </div>
        </div>
      </section>

      {/* 04 Values */}
      <section className="a-values" id="values" aria-labelledby="values-title">
        <div className="container">
          <div className="a-values__head">
            <div data-reveal>
              <span className="eyebrow">Our Values</span>
              <h2 id="values-title">
                The heart of <span className="script">Catcha.</span>
              </h2>
            </div>
            <p data-reveal>
              More than what we serve, it's how we serve — these are the values that guide every cup, every event, and every
              experience.
            </p>
          </div>
          <ul className="a-values__grid" data-stagger>
            {values.map((v) => (
              <li key={v.name} className="a-value">
                <span className="a-value__icon">{v.icon}</span>
                <h3>{v.name}</h3>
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
              The Preparation Experience
            </span>
            <h2 id="care-title" data-reveal>
              Crafted
              <br />
              with <span className="script">care.</span>
            </h2>
            <p data-reveal>
              From whisking vibrant matcha to brewing rich, aromatic coffee, every drink is prepared with precision, passion, and
              an eye for detail.
            </p>
            <div data-reveal>
              <Link className="btn btn--sm" to="/menu-services#menu">
                See Our Drinks <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="a-care__photos">
            <div className="a-care__photo" style={{ ['--tilt' as string]: '-4deg' }} data-rotate-in>
              <img src={images.matchaTexture} alt="Freshly whisked matcha close-up" loading="lazy" />
            </div>
            <div className="a-care__photo a-care__photo--tall" style={{ ['--tilt' as string]: '2deg' }} data-rotate-in>
              <img src={images.cottonCandyCup} alt="Matcha poured over pink cotton candy milk" loading="lazy" />
            </div>
            <div className="a-care__photo" style={{ ['--tilt' as string]: '4deg' }} data-rotate-in>
              <img src={images.coffeeTexture} alt="Iced coffee close-up" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* 06 Events */}
      <section className="h-events" aria-labelledby="events-title">
        <div className="h-events__left" data-slide="left">
          <img src={images.eventGuestsMatcha} alt="Guests holding Catcha matcha drinks at a wedding" loading="lazy" />
        </div>
        <div className="h-events__copy">
          <span className="eyebrow" data-reveal>
            Catcha at Events
          </span>
          <h2 id="events-title" data-reveal>
            More than a drink —
            <br />
            a shared experience.
          </h2>
          <p data-reveal>
            From intimate gatherings to grand celebrations, Catcha brings a refreshing, stylish, and interactive beverage
            experience that guests truly remember.
          </p>
          <div data-reveal>
            <Link className="btn btn--sm" to="/menu-services#services">
              Explore Event Catering <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="h-events__right" data-slide="right">
          <img src={images.coffeePour} alt="Coffee poured over milk and ice from a pink espresso machine" loading="lazy" />
        </div>
      </section>

      {/* 07 Team */}
      <section className="a-team" aria-labelledby="team-title">
        <div className="a-team__img" data-slide="left">
          <img src={images.staffApronTray} alt="Catcha team member serving a tray of drinks" loading="lazy" />
        </div>
        <div className="a-team__copy">
          <span className="eyebrow" data-reveal>
            Our Team &amp; Service
          </span>
          <h2 id="team-title" data-reveal>
            The people behind
            <br />
            your <span className="script">Catcha</span> experience.
          </h2>
          <p data-reveal>
            A passionate team that loves coffee, matcha, and people. We're here to deliver not just great drinks, but a
            seamless, attentive, and beautifully presented experience from first pour to last cup.
          </p>
          <ul className="a-team__list" data-stagger>
            {team.map((t) => (
              <li key={t.title}>
                <span className="a-team__icon">{t.icon}</span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <blockquote className="a-quote" data-slide="right">
          <span className="a-quote__mark" aria-hidden="true">
            “
          </span>
          <p>We believe great drinks do more than refresh — they bring people together.”</p>
          <footer>The Catcha Team</footer>
        </blockquote>
      </section>

      {/* 08 Identity */}
      <section className="a-identity" aria-labelledby="identity-title">
        <ul className="a-identity__photos" data-stagger>
          {identity.map((p) => (
            <li key={p.src} className={`a-identity__photo a-identity__photo--${p.shape}`}>
              <img src={p.src} alt={p.alt} loading="lazy" />
            </li>
          ))}
        </ul>
        <div className="a-identity__copy" data-reveal>
          <span className="eyebrow">The Catcha Experience</span>
          <h2 id="identity-title">
            A signature <em>pink-and-green</em> experience.
          </h2>
          <p>
            Fresh, modern, and distinctly Catcha — our signature palette, thoughtful details, and elevated styling create a
            beverage experience that feels both inviting and memorable.
          </p>
        </div>
      </section>

      {/* 09 CTA */}
      <section className="h-cta" aria-labelledby="about-cta">
        <img className="h-cta__bg" data-parallax="0.08" src={images.matchaTexture} alt="" aria-hidden="true" loading="lazy" />
        <svg className="h-cta__edge" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0 L1440 0 L1440 22 C1160 52 900 10 620 30 C380 48 180 20 0 40 Z" fill="var(--cream)" />
        </svg>
        <div className="container h-cta__inner">
          <h2 id="about-cta" data-reveal>
            Let's Create Your Next Event
            <br />
            with <span className="script">Catcha.</span>
          </h2>
          <div data-reveal>
            <Link className="btn btn--white" to="/contact#inquiry">
              Inquire for Your Event <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
