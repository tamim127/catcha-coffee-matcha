import { useEffect } from 'react';

/** Sets the page title and meta description on mount (client-side only; see docs/SEO_REPORT.md). */
export function Seo({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = title;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = description;
    let og = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (!og) {
      og = document.createElement('meta');
      og.setAttribute('property', 'og:title');
      document.head.appendChild(og);
    }
    og.content = title;
  }, [title, description]);
  return null;
}
