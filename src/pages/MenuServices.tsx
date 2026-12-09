import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarDays,
  CupSoda,
  HeartHandshake,
  Layers,
  Megaphone,
  Star,
  Users,
} from 'lucide-react';
import { Seo } from '../components/Seo';
import { CtaBand, DrinkCards, PhotoHero } from '../components/Blocks';
import { useSiteAnimations } from '../motion/useSiteAnimations';
import { images } from '../data/assets';
import { featuredDrinks } from '../data/featured';
import type { ProductCategory } from '../data/products';

const collections: Array<{ cat: ProductCategory; kicker: string; title: [string, string]; text: string; img: string; tone: string }> = [
  { cat: 'matcha', kicker: 'Matcha Collection', title: ['Matcha', 'Collection'], text: 'Our matcha-forward creations, from classics to signature blends.', img: images.matchaTexture, tone: 'green' },
  { cat: 'coffee', kicker: 'Coffee Collection', title: ['Coffee', 'Collection'], text: 'Rich, smooth, and perfectly balanced coffee creations.', img: images.posterHoneyAmericano, tone: 'coffee' },
  { cat: 'signature', kicker: 'Signature Sips', title: ['Signature', 'Sips'], text: 'Catcha originals that blend coffee, matcha, and unique flavors.', img: images.cottonCandyCup, tone: 'pink' },
  { cat: 'seasonal', kicker: 'Seasonal Specials', title: ['Seasonal', 'Specials'], text: 'Limited-time drinks inspired by the season’s best flavors.', img: images.honeySpoon, tone: 'gold' },
];

const eventTypes = [
  { icon: <HeartHandshake size={22} />, label: 'Weddings' },
  { icon: <CalendarDays size={22} />, label: 'Private Events' },
  { icon: <Megaphone size={22} />, label: 'Brand Activations' },
  { icon: <Users size={22} />, label: 'Gatherings' },
  { icon: <CupSoda size={22} />, label: 'Beverage Bars' },
];

const packages = [
  { icon: <CupSoda size={22} />, title: 'The Catcha Bar', text: 'A full-service beverage bar featuring our signature coffee, matcha, and curated sips.' },
  { icon: <Layers size={22} />, title: 'Custom Menus', text: 'Personalized drink selections, seasonal creations, and branded options.' },
  { icon: <Star size={22} />, title: 'Full-Service Setup', text: 'Professional bar setup, friendly baristas, and a seamless, premium experience.' },
];

const gallery = [
  { src: images.icedMatchaTop, alt: 'Iced matcha from above', tilt: -4 },
  { src: images.posterHoneyAmericano, alt: 'Honey Americano over ice', tilt: 3 },
  { src: images.cocoCatcha, alt: 'Coco-Catcha coconut drink', tilt: -2 },
  { src: images.cottonCandyCup, alt: 'Pink cotton candy matcha', tilt: 4 },
  { src: images.coffeeTexture, alt: 'Iced coffee close-up', tilt: -3 },
];

export function MenuServices() {
  const ref = useRef<HTMLDivElement>(null);
  useSiteAnimations(ref);

  const [filter, setFilter] = useState<ProductCategory | null>(null);
  const drinks = useMemo(() => (filter ? featuredDrinks.filter((d) => d.category === filter) : featuredDrinks), [filter]);

  return (
    <div ref={ref} className="home menu">
      <Seo
        title="Coffee & Matcha Menu and Catering Services | Catcha"
        description="Browse Catcha's coffee and matcha collections and explore event catering services for weddings, private events, gatherings and brand activations."
      />

      {/* 01 Hero */}
      <PhotoHero
        titleId="menu-title"
        image={images.creamyMatchaCup}
        imagePosition="50% 75%"
        title={
          <>
            <span data-intro className="h-hero__l1">
              Menu &amp;
            </span>
            <span data-intro className="script h-hero__script">
              Services
            </span>
          </>
        }
        lead="Our signature coffee, matcha, and event beverage experiences — crafted to elevate everyday moments and life's biggest celebrations."
        actions={
          <>
            <a className="btn btn--sm" href="#menu">
              Explore the Menu <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a className="btn btn--sm btn--outline" href="#services">
              Book Our Services
            </a>
          </>
        }
      />

      {/* 02 Collections */}
      <section className="m-collections" aria-labelledby="collections-title">
        <div className="container">
          <div className="m-intro">
            <div data-reveal>
              <span className="eyebrow">Our Offerings</span>
              <h2 id="collections-title">
                Discover
                <br />
                <em>Our Collections</em>
              </h2>
            </div>
            <span className="v-rule" aria-hidden="true" />
            <p data-reveal>
              From handcrafted drinks to full-service beverage experiences, Catcha brings the best of coffee, matcha, and
              creativity to every occasion.
            </p>
            <a href="#menu" className="circle-btn" aria-label="Go to featured drinks" data-reveal>
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
          <ul className="m-collections__grid" data-stagger>
            {collections.map((c) => (
              <li key={c.cat}>
                <a
                  href="#menu"
                  className={`collection-card collection-card--${c.tone}`}
                  onClick={() => setFilter(c.cat)}
                  aria-label={`${c.kicker}: show these drinks`}
                >
                  <img src={c.img} alt="" loading="lazy" />
                  <span className="collection-card__body">
                    <span className="collection-card__kicker">{c.kicker}</span>
                    <span className="collection-card__title">
                      {c.title[0]}
                      <br />
                      {c.title[1]}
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
              <span className="eyebrow">Signature Sips</span>
              <h2 id="featured-title">Our Featured Drinks</h2>
            </div>
            {filter ? (
              <button type="button" className="text-link text-link--btn" onClick={() => setFilter(null)}>
                Show all drinks <ArrowRight size={16} aria-hidden="true" />
              </button>
            ) : (
              <Link className="text-link" to="/contact#inquiry" data-reveal>
                Ask for the Full Menu <ArrowRight size={16} aria-hidden="true" />
              </Link>
            )}
          </div>
          <DrinkCards drinks={drinks} />
        </div>
      </section>

      {/* 04 Event catering */}
      <section className="h-events" id="services" aria-labelledby="services-title" style={{ scrollMarginTop: 40 }}>
        <div className="h-events__left" data-slide="left">
          <img src={images.eventGuestsMatcha} alt="Guests holding Catcha matcha drinks at a wedding" loading="lazy" />
        </div>
        <div className="h-events__copy">
          <span className="eyebrow" data-reveal>
            Event Catering
          </span>
          <h2 id="services-title" data-reveal>
            <em>Beverage Experiences</em>
            <br />
            <em>for Life's Special Events</em>
          </h2>
          <p data-reveal>
            Bring the Catcha experience to your event with a curated beverage bar, signature drinks, and seamless on-site
            service that delights your guests.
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

      {/* 05 Service packages */}
      <section className="m-packages" aria-labelledby="packages-title">
        <div className="container m-packages__grid">
          <div>
            <span className="eyebrow" data-reveal>
              Service Packages
            </span>
            <h2 id="packages-title" data-reveal>
              Customizable
              <br />
              <em>Beverage Stations</em>
            </h2>
            <p data-reveal>
              Tailored beverage experiences designed for your event, style, and guest list — from intimate gatherings to
              large-scale activations.
            </p>
            <div data-reveal>
              <Link className="btn btn--sm" to="/contact#inquiry">
                Request a Package <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <ul className="m-packages__card" data-stagger>
            {packages.map((p) => (
              <li key={p.title}>
                <span className="m-packages__icon">{p.icon}</span>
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
          <g clipPath="url(#pkg-ribbon)">
            <image href={images.matchaTexture} x="0" y="0" width="300" height="400" preserveAspectRatio="xMidYMid slice" />
          </g>
        </svg>
      </section>

      {/* 06 Gallery + experience */}
      <section className="m-gallery" aria-labelledby="gallery-title">
        <ul className="m-gallery__photos" data-stagger>
          {gallery.map((g) => (
            <li key={g.src} className="m-gallery__photo" style={{ ['--tilt' as string]: `${g.tilt}deg` }}>
              <img src={g.src} alt={g.alt} loading="lazy" />
            </li>
          ))}
        </ul>
        <div className="m-gallery__copy" data-reveal>
          <span className="eyebrow">The Catcha Experience</span>
          <h2 id="gallery-title">
            Coffee &amp; Matcha,
            <br />
            <em>Curated for Every Occasion.</em>
          </h2>
          <Link to="/about" className="circle-btn" aria-label="About the Catcha experience">
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 07 CTA */}
      <CtaBand
        titleId="menu-cta"
        title={
          <>
            Bring Catcha to Your Next Event
            <br />
            <span className="script">Request a Quote Today.</span>
          </>
        }
        to="/contact#inquiry"
        label="Request a Quote"
      />
    </div>
  );
}
