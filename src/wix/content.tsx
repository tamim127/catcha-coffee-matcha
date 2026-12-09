import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { wixFetch } from './client';
import type {
  Drink,
  EventType,
  Faq,
  Feature,
  GalleryPhoto,
  MenuCollection,
  Moment,
  Occasion,
  Section,
  SiteContent,
  SiteSettings,
} from './types';

interface QueryResponse<T> {
  dataItems?: Array<{ id: string; data: T }>;
}

async function queryItems<T>(dataCollectionId: string, limit = 100): Promise<T[]> {
  const res = await wixFetch<QueryResponse<T>>('/wix-data/v2/items/query', {
    method: 'POST',
    body: JSON.stringify({ dataCollectionId, query: { paging: { limit, offset: 0 } } }),
  });
  return (res.dataItems ?? []).map((item) => item.data);
}

const byOrder = <T extends { order?: number }>(rows: T[]): T[] =>
  [...rows].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

const EMPTY: SiteContent = {
  settings: {},
  home: [],
  about: [],
  menu: [],
  contact: [],
  drinks: [],
  menuCollections: [],
  eventTypes: [],
  features: [],
  faqs: [],
  moments: [],
  gallery: [],
  occasions: [],
};

interface ContentState {
  content: SiteContent;
  loading: boolean;
  error: string | null;
}

const ContentContext = createContext<ContentState>({ content: EMPTY, loading: true, error: null });

/**
 * Loads every collection once, in parallel, and keeps it for the whole visit. Page navigation is
 * then instant and a change in the Wix dashboard shows on the next page load.
 */
export function WixContentProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ContentState>({ content: EMPTY, loading: true, error: null });

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const [
          settings,
          home,
          about,
          menu,
          contact,
          drinks,
          menuCollections,
          eventTypes,
          features,
          faqs,
          moments,
          gallery,
          occasions,
        ] = await Promise.all([
          queryItems<SiteSettings>('SiteSettings', 1),
          queryItems<Section>('HomePage'),
          queryItems<Section>('AboutPage'),
          queryItems<Section>('MenuPage'),
          queryItems<Section>('ContactPage'),
          queryItems<Drink>('Drinks'),
          queryItems<MenuCollection>('MenuCollections'),
          queryItems<EventType>('EventTypes'),
          queryItems<Feature>('Features'),
          queryItems<Faq>('Faqs'),
          queryItems<Moment>('Moments'),
          queryItems<GalleryPhoto>('Gallery'),
          queryItems<Occasion>('Occasions'),
        ]);

        if (cancelled) return;
        setState({
          loading: false,
          error: null,
          content: {
            settings: settings[0] ?? {},
            home: byOrder(home),
            about: byOrder(about),
            menu: byOrder(menu),
            contact: byOrder(contact),
            drinks: byOrder(drinks),
            menuCollections: byOrder(menuCollections),
            eventTypes: byOrder(eventTypes),
            features: byOrder(features),
            faqs: byOrder(faqs),
            moments: byOrder(moments),
            gallery: byOrder(gallery),
            occasions: byOrder(occasions),
          },
        });
      } catch (err) {
        if (cancelled) return;
        setState({ content: EMPTY, loading: false, error: (err as Error).message });
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return <ContentContext.Provider value={state}>{children}</ContentContext.Provider>;
}

export function useContent(): ContentState {
  return useContext(ContentContext);
}

export function useSettings(): SiteSettings {
  return useContent().content.settings;
}

/** The sections of one page, keyed by `sectionKey`, so a page reads `s('hero')`. */
export function usePageSections(page: 'home' | 'about' | 'menu' | 'contact') {
  const { content, loading, error } = useContent();
  const sections = content[page];

  return useMemo(() => {
    const map = new Map(sections.map((s) => [s.sectionKey, s]));
    const section = (key: string): Section => map.get(key) ?? { sectionKey: key };
    return { section, sections, loading, error };
  }, [sections, loading, error]);
}

export function useFeatures(group: string): Feature[] {
  const { features } = useContent().content;
  return useMemo(() => features.filter((f) => f.group === group), [features, group]);
}

export function useGallery(group: string): GalleryPhoto[] {
  const { gallery } = useContent().content;
  return useMemo(() => gallery.filter((g) => g.group === group), [gallery, group]);
}

export function useEventTypes(scope: string): EventType[] {
  const { eventTypes } = useContent().content;
  return useMemo(() => eventTypes.filter((t) => t.scope === scope), [eventTypes, scope]);
}
