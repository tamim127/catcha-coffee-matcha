import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarDays,
  ClipboardList,
  Coffee,
  HeartHandshake,
  Instagram,
  Mail,
  MapPin,
  Megaphone,
  MessageCircle,
  Phone,
  Users,
} from 'lucide-react';
import { Seo } from '../components/Seo';
import { InquiryForm } from '../components/InquiryForm';
import { CtaBand, MomentsCarousel, PhotoHero } from '../components/Blocks';
import { useSiteAnimations } from '../motion/useSiteAnimations';
import { images } from '../data/assets';
import { siteConfig } from '../data/siteConfig';

const steps = [
  { icon: <CalendarDays size={26} />, title: '1. Send an Inquiry', text: 'Fill out the form with your event details.' },
  { icon: <MessageCircle size={26} />, title: "2. Let's Connect", text: 'Our team will get back to you with availability, options, and a tailored quote.' },
  { icon: <ClipboardList size={26} />, title: '3. Confirm & Plan', text: "Finalize the details, and we'll take care of the setup and experience." },
  { icon: <Coffee size={26} />, title: '4. Enjoy Catcha at Your Event', text: 'A premium coffee & matcha experience, crafted for your guests.' },
];

const occasions = [
  { icon: <HeartHandshake size={18} />, title: 'Weddings', text: 'A charming coffee & matcha bar for your big day.', img: images.eventGuestsMatcha },
  { icon: <Users size={18} />, title: 'Private Events', text: 'Birthdays, celebrations, and exclusive gatherings.', img: images.pinkCupGlove },
  { icon: <Megaphone size={18} />, title: 'Brand Activations', text: 'Elevate your brand with a custom beverage experience.', img: images.icedMatchaTop },
  { icon: <CalendarDays size={18} />, title: 'Gatherings', text: 'From corporate events to community meetups.', img: images.heroStaffTray },
];

const faqs = [
  {
    q: 'How far in advance should I book?',
    a: 'As early as you can, so we can hold your date. Send your inquiry with the event date and we will confirm availability.',
  },
  {
    q: 'What types of events do you cater?',
    a: 'Weddings, private celebrations, gatherings, and brand activations. Tell us what you have in mind and we will let you know how we can help.',
  },
  {
    q: 'Can you customize the menu for my event?',
    a: 'Yes. Share your ideas in the event details and we will put together a drink selection that fits your theme and guests.',
  },
  {
    q: 'Do you provide setup and service on-site?',
    a: 'Our full-service option covers the bar setup and baristas at your event. Mention it in your inquiry and we will include it in your quote.',
  },
];

export function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  useSiteAnimations(ref);
  const { contact } = siteConfig;

  return (
    <div ref={ref} className="home contact">
      <Seo
        title="Contact Catcha | Request a Catering Quote"
        description="Request a coffee and matcha beverage catering quote from Catcha. Tell us about your event and our team will get back to you."
      />

      {/* 01 Hero */}
      <PhotoHero
        titleId="contact-title"
        image={images.icedLatteHand}
        imagePosition="50% 55%"
        labels={false}
        title={
          <>
            <span data-intro className="h-hero__l1">
              Contact &amp;
            </span>
            <span data-intro className="script h-hero__script">
              Inquiries
            </span>
          </>
        }
        lead="Book Catcha for your next event — from intimate gatherings to large-scale celebrations, we bring a premium coffee & matcha experience to you."
        actions={
          <>
            <a className="btn btn--sm" href="#inquiry">
              Request a Quote <ArrowRight size={16} aria-hidden="true" />
            </a>
            <Link className="btn btn--sm btn--outline" to="/menu-services#services">
              View Our Services
            </Link>
          </>
        }
      />

      {/* 02 Form */}
      <section className="c-form" id="inquiry" aria-labelledby="inquiry-title" style={{ scrollMarginTop: 40 }}>
        <div className="container c-form__grid">
          <div className="c-form__img" data-clip>
            <img src={images.staffApronTray} alt="Catcha team member serving a tray of drinks" loading="lazy" />
          </div>

          <div className="c-form__card" data-reveal>
            <span className="eyebrow">Event Inquiry Form</span>
            <h2 id="inquiry-title">
              Request a <span className="script">Quote</span>
            </h2>
            <p className="c-form__intro">
              Tell us about your event, and our team will get back to you with a customized proposal, availability, and next
              steps.
            </p>
            <InquiryForm />
          </div>

          <aside className="c-touch" aria-labelledby="touch-title" data-reveal>
            <span className="eyebrow">Get in Touch</span>
            <h2 id="touch-title">
              <em>We'd Love to Hear From You</em>
            </h2>
            <ul className="c-touch__list">
              {contact.email && (
                <li>
                  <span className="c-touch__icon">
                    <Mail size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <strong>Email Us</strong>
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  </span>
                </li>
              )}
              {contact.phone && (
                <li>
                  <span className="c-touch__icon">
                    <Phone size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <strong>Call Us</strong>
                    <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>
                  </span>
                </li>
              )}
              {contact.location && (
                <li>
                  <span className="c-touch__icon">
                    <MapPin size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <strong>Visit Us</strong>
                    {contact.location}
                  </span>
                </li>
              )}
              <li>
                <span className="c-touch__icon">
                  <Instagram size={18} aria-hidden="true" />
                </span>
                <span>
                  <strong>Chat on Instagram</strong>
                  Send us a message for quick event questions.
                </span>
              </li>
            </ul>
            <a className="c-touch__btn" href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer">
              <Instagram size={16} aria-hidden="true" /> Message Us on Instagram <ArrowRight size={16} aria-hidden="true" />
            </a>
            <div className="c-touch__follow">
              <span>Follow Us</span>
              <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Catcha on Instagram">
                <Instagram size={18} aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* 03 Process */}
      <section className="c-process" aria-labelledby="process-title">
        <div className="container c-process__grid">
          <div data-reveal>
            <span className="eyebrow">The Inquiry Process</span>
            <h2 id="process-title">
              From Inquiry
              <br />
              to <span className="script">Your Event</span>
            </h2>
            <p>A simple, seamless process to bring the Catcha experience to your special occasion.</p>
          </div>
          <ol className="c-steps" data-stagger>
            {steps.map((s) => (
              <li key={s.title}>
                <span className="c-steps__icon">{s.icon}</span>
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
              <span className="eyebrow">Event Types &amp; Services</span>
              <h2 id="occasions-title">
                Perfect for <em>Every Occasion.</em>
              </h2>
            </div>
            <p data-reveal>A curated beverage experience that adds a unique and memorable touch to any event.</p>
            <div data-reveal>
              <Link className="btn btn--sm btn--outline" to="/menu-services#services">
                Explore Our Services <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
        <ul className="c-occasions__grid" data-stagger>
          {occasions.map((o) => (
            <li key={o.title}>
              <Link to="/menu-services#services" className="occasion">
                <img src={o.img} alt="" loading="lazy" />
                <span className="occasion__icon">{o.icon}</span>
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
            <span className="eyebrow">Quick Questions</span>
            <h2 id="faq-title">
              Frequently
              <br />
              Asked <span className="script">Questions</span>
            </h2>
            <p>Have a question? Here are some quick answers to help you plan your event with Catcha.</p>
          </div>
          <span className="v-rule" aria-hidden="true" />
          <div className="c-faq__list" data-stagger>
            {faqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 06 Carousel */}
      <MomentsCarousel title="Catcha in Moments" showTitle={false} />

      {/* 07 CTA */}
      <CtaBand
        titleId="contact-cta"
        title={
          <>
            Let's Bring <span className="script">Catcha</span>
            <br />
            <em className="h-cta__em">to Your Next Event.</em>
          </>
        }
        aside="Get in touch today to check availability, request a quote, and start planning your custom Catcha experience."
        to="/contact#inquiry"
        label="Request a Quote"
      />
    </div>
  );
}
