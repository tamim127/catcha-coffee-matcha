import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSettings } from '../wix/content';
import { imageUrl } from '../wix/media';
import { getLenis, scrollToTarget } from '../motion/lenis';
import { Interactions } from '../motion/Interactions';

/** The bundled logo is the fallback while the CMS value is unavailable. */
const FALLBACK_LOGO = '/images/catcha-logo.png';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/menu-services.html', label: 'Menu & Services' },
  { to: '/about.html', label: 'About' },
  { to: '/contact.html', label: 'Contact' },
];

/* Pages whose hero is a full-bleed photo: the header sits over it. */
const overlayPages = ['/', '/about.html', '/menu-services.html', '/contact.html'];

function Wordmark({ onClick }: { onClick?: () => void }) {
  const { brandName = 'Catcha', descriptor = 'Coffee & Matcha', logo } = useSettings();
  return (
    <Link to="/" className="wordmark" aria-label={`${brandName} ${descriptor}, home`} onClick={onClick}>
      <img
        className="wordmark__logo"
        src={imageUrl(logo) ?? FALLBACK_LOGO}
        alt={brandName}
        width={608}
        height={376}
        decoding="async"
      />
    </Link>
  );
}

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function Layout() {
  const { pathname, hash } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const curtain = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const overlay = overlayPages.includes(pathname);
  const settings = useSettings();

  const prevPath = useRef<string | null>(null);

  // Route change: close the menu, play the curtain, jump to top, then glide to any #hash target.
  // A hash-only change on the same page just glides, with no curtain.
  useLayoutEffect(() => {
    const samePage = prevPath.current === pathname;
    prevPath.current = pathname;
    setOpen(false);
    setHidden(false);
    const target = hash ? document.getElementById(hash.slice(1)) : null;

    if (!samePage) {
      scrollToTarget(0, true);
      if (curtain.current && !reduceMotion()) {
        gsap.fromTo(
          curtain.current,
          { clipPath: 'inset(0% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 100% 0%)', duration: 1, ease: 'expo.inOut', delay: 0.15 },
        );
        gsap.fromTo(curtain.current.children, { opacity: 1, y: 0 }, { opacity: 0, y: -30, duration: 0.5, ease: 'power2.in' });
      }
    }
    const t = window.setTimeout(
      () => {
        if (!samePage) ScrollTrigger.refresh();
        if (target) scrollToTarget(target);
      },
      samePage ? 0 : 500,
    );
    return () => window.clearTimeout(t);
  }, [pathname, hash]);

  // Header state on scroll: frosted once past the top, hidden while scrolling down.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 400);
        last = y;
      }
      if (progress.current) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mobile menu: lock page scroll and close on Escape.
  useEffect(() => {
    const lenis = getLenis();
    document.documentElement.classList.toggle('menu-open', open);
    if (open) lenis?.stop();
    else lenis?.start();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Same-page anchor links (#inquiry, #menu …) glide with Lenis. Links to another
  // page with a hash are left to the router effect above.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="#"]');
      if (!a) return;
      const url = new URL(a.href);
      if (url.pathname !== window.location.pathname || url.hash.length < 2) return;
      const el = document.getElementById(url.hash.slice(1));
      if (!el) return;
      if (a.getAttribute('href')!.startsWith('#')) {
        e.preventDefault();
        history.replaceState(history.state, '', url.hash);
      } else if (url.hash !== window.location.hash) {
        return; // the router will change the hash and the effect above scrolls
      }
      scrollToTarget(el);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const headerClass = [
    'site-header',
    overlay && 'site-header--overlay',
    scrolled && 'is-scrolled',
    hidden && !open && 'is-hidden',
    open && 'is-open',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div className="route-curtain" ref={curtain} aria-hidden="true">
        <img
          className="route-curtain__logo"
          src={imageUrl(settings.logo) ?? FALLBACK_LOGO}
          alt=""
          width={608}
          height={376}
          decoding="async"
        />
      </div>

      <header className={headerClass}>
        <div className="scroll-progress" ref={progress} aria-hidden="true" />
        <div className="container site-header__inner">
          <Wordmark />
          <nav className="nav" aria-label="Primary">
            {links.map((l) =>
              l.to === '/menu-services.html' ? (
                <div key={l.to} className="nav__drop">
                  <NavLink to={l.to}>
                    {l.label} <ChevronDown size={14} aria-hidden="true" />
                  </NavLink>
                  <div className="nav__menu">
                    <Link to="/menu-services.html#menu">Our menu</Link>
                    <Link to="/menu-services.html#services">Catering services</Link>
                  </div>
                </div>
              ) : (
                <NavLink key={l.to} to={l.to} end={l.end}>
                  {l.label}
                </NavLink>
              ),
            )}
          </nav>
          <div className="site-header__right">
            <Link className="btn btn--sm" to="/contact.html#inquiry">
              Request a Quote <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </div>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="menu-toggle__bars" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>

      <div id="mobile-nav" className={`mobile-nav${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <nav aria-label="Mobile">
          {links.map((l, i) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              tabIndex={open ? 0 : -1}
              style={{ ['--i' as string]: i }}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="mobile-nav__foot" style={{ ['--i' as string]: links.length }}>
          <Link className="btn" to="/contact.html#inquiry" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
            Request a Quote <ArrowRight size={16} aria-hidden="true" />
          </Link>
          {settings.instagramUrl && (
            <a
              href={settings.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={open ? 0 : -1}
              className="mobile-nav__ig"
            >
              <Instagram size={18} aria-hidden="true" /> {settings.instagramHandle}
            </a>
          )}
        </div>
      </div>

      <main id="main" className={overlay ? undefined : 'main--padded'}>
        <Outlet />
      </main>

      <Footer />
      <Interactions />
    </>
  );
}

function Footer() {
  const settings = useSettings();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__cols">
          <div className="site-footer__brand">
            <Wordmark />
          </div>
          <div>
            <h2 className="site-footer__h">Quick Links</h2>
            <ul>
              {links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="site-footer__h">Services</h2>
            <ul>
              <li>
                <Link to="/menu-services.html#services">Event Catering</Link>
              </li>
              <li>
                <Link to="/menu-services.html#services">Beverage Bar Setup</Link>
              </li>
              <li>
                <Link to="/menu-services.html#services">Weddings</Link>
              </li>
              <li>
                <Link to="/menu-services.html#services">Private Events</Link>
              </li>
              <li>
                <Link to="/menu-services.html#services">Brand Activations</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="site-footer__h">Let's Connect</h2>
            <ul className="site-footer__contact">
              {settings.email && (
                <li>
                  <Mail size={15} aria-hidden="true" />
                  <a href={`mailto:${settings.email}`}>{settings.email}</a>
                </li>
              )}
              {settings.phone && (
                <li>
                  <Phone size={15} aria-hidden="true" />
                  <a href={`tel:${settings.phone.replace(/\s/g, '')}`}>{settings.phone}</a>
                </li>
              )}
              {settings.location && (
                <li>
                  <MapPin size={15} aria-hidden="true" />
                  {settings.location}
                </li>
              )}
              {settings.instagramUrl && (
                <li>
                  <Instagram size={15} aria-hidden="true" />
                  <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer">
                    {settings.instagramHandle}
                  </a>
                </li>
              )}
            </ul>
          </div>
          <div className="socials">
            {settings.instagramUrl && (
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${settings.brandName ?? 'Catcha'} on Instagram`}
              >
                <Instagram size={18} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
        <div className="site-footer__bottom">
          <span>
            © {new Date().getFullYear()} {settings.footerNote}
          </span>
          <button type="button" className="to-top" onClick={() => scrollToTarget(0)}>
            Back to top <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
