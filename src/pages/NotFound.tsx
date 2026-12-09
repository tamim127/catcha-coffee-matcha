import { Link } from 'react-router-dom';
import { Seo } from '../components/Seo';

export function NotFound() {
  return (
    <section className="section" style={{ textAlign: 'center', minHeight: '60svh' }}>
      <Seo title="Page not found | Catcha" description="This page could not be found." />
      <div className="container">
        <h1 style={{ fontSize: 'clamp(3rem, 8vw, 6rem)' }}>
          Page <em>not found.</em>
        </h1>
        <p className="lead" style={{ margin: '24px auto' }}>
          The page you are looking for may have moved.
        </p>
        <Link className="btn" to="/">
          Back to home
        </Link>
      </div>
    </section>
  );
}
