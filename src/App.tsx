import { HashRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { SmoothScroll } from './motion/SmoothScroll';
import { Home } from './pages/Home';
import { MenuServices } from './pages/MenuServices';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { NotFound } from './pages/NotFound';
import { WixContentProvider, useContent } from './wix/content';

/**
 * Every page is built from the Wix CMS, and the entrance animations split headings into
 * per-word spans once a page mounts. So the site waits for the content and then mounts
 * each page complete — no half-drawn page, and no heading re-rendered under GSAP.
 */
function ContentGate() {
  const { loading, error, retry } = useContent();

  if (loading) {
    return (
      <div className="boot-screen" role="status" aria-live="polite">
        <img className="boot-screen__logo" src="/images/catcha-logo.png" alt="Catcha" width={608} height={376} />
        <div className="boot-screen__bar" aria-hidden="true">
          <span />
        </div>
        <span className="sr-only">Loading</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="boot-screen boot-screen--error" role="alert">
        <img className="boot-screen__logo" src="/images/catcha-logo.png" alt="Catcha" width={608} height={376} />
        <p>We couldn't load the site content just now. Check your connection and try again.</p>
        <button type="button" className="btn" onClick={retry}>
          Try again
        </button>
        <a className="boot-screen__alt" href="https://www.instagram.com/catcha.sa/" target="_blank" rel="noopener noreferrer">
          Or message us on Instagram
        </a>
      </div>
    );
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="menu-services" element={<MenuServices />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <WixContentProvider>
      <HashRouter>
        <SmoothScroll />
        <ContentGate />
      </HashRouter>
    </WixContentProvider>
  );
}
