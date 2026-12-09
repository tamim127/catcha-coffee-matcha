/**
 * Post-build step.
 *
 * Wix serves uploaded files unchanged and does not rewrite unknown paths, so a single-page app
 * 404s on a direct hit to /about. This writes a real HTML file for every route, each carrying that
 * page's own SEO tags read from the Wix CMS, plus 404.html, sitemap.xml and robots.txt.
 *
 * Run it after `vite build`; `npm run build` already does.
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');

const CLIENT_ID = '5ecb21be-4cfb-4216-98eb-cde6b485fadf';
const SITE_URL = (process.env.SITE_URL ?? 'https://headless-xrfhfwengtd-linabdulkarimm-140e.wix-site-host.com').replace(/\/$/, '');

/**
 * Route file → the collection whose `hero` row holds its SEO tags.
 *
 * The files are `about.html`, not `about/index.html`: Wix redirects `/about/` to `/about` and
 * then 404s, so a folder index never resolves. A real `.html` file at the path the links use is
 * the only shape it serves.
 */
const ROUTES = [
  { file: 'index.html', path: '', collection: 'HomePage', priority: '1.0' },
  { file: 'menu-services.html', path: 'menu-services.html', collection: 'MenuPage', priority: '0.9' },
  { file: 'about.html', path: 'about.html', collection: 'AboutPage', priority: '0.8' },
  { file: 'contact.html', path: 'contact.html', collection: 'ContactPage', priority: '0.9' },
];

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

async function wixToken() {
  const res = await fetch('https://www.wixapis.com/oauth2/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ clientId: CLIENT_ID, grantType: 'anonymous' }),
  });
  if (!res.ok) throw new Error(`Wix token request failed (${res.status}).`);
  const { access_token } = await res.json();
  if (!access_token) throw new Error('Wix returned no access token.');
  return access_token;
}

async function query(token, dataCollectionId, limit = 50) {
  const res = await fetch('https://www.wixapis.com/wix-data/v2/items/query', {
    method: 'POST',
    headers: { Authorization: token, 'Content-Type': 'application/json' },
    body: JSON.stringify({ dataCollectionId, query: { paging: { limit, offset: 0 } } }),
  });
  if (!res.ok) throw new Error(`Wix query ${dataCollectionId} failed (${res.status}).`);
  const { dataItems = [] } = await res.json();
  return dataItems.map((i) => i.data);
}

function headFor({ url, title, description, image, siteName, noindex }) {
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${esc(url)}" />`,
    noindex ? '<meta name="robots" content="noindex" />' : '',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(siteName)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    image ? `<meta property="og:image" content="${esc(image)}" />` : '',
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    image ? `<meta name="twitter:image" content="${esc(image)}" />` : '',
  ];
  return tags.filter(Boolean).join('\n    ');
}

function applyHead(html, head) {
  return html
    .replace(/<title>[\s\S]*?<\/title>\s*/, '')
    .replace(/<meta name="description"[^>]*>\s*/, '')
    .replace('</head>', `  ${head}\n  </head>`);
}

async function main() {
  const shell = await readFile(join(dist, 'index.html'), 'utf8');

  let settings = {};
  const seo = new Map();
  try {
    const token = await wixToken();
    const [settingsRows, ...pages] = await Promise.all([
      query(token, 'SiteSettings', 1),
      ...ROUTES.map((r) => query(token, r.collection)),
    ]);
    settings = settingsRows[0] ?? {};
    ROUTES.forEach((route, i) => {
      const hero = pages[i].find((s) => s.sectionKey === 'hero') ?? {};
      seo.set(route.path, hero);
    });
    console.log('prerender: SEO tags read from the Wix CMS');
  } catch (err) {
    console.warn(`prerender: could not reach the Wix CMS (${err.message}); using the shell's own tags`);
  }

  const siteName = `${settings.brandName ?? 'Catcha'} ${settings.descriptor ?? 'Coffee & Matcha'}`.trim();
  const fallbackTitle = shell.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? siteName;
  const fallbackDesc = shell.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';

  for (const route of ROUTES) {
    const hero = seo.get(route.path) ?? {};
    const url = route.path ? `${SITE_URL}/${route.path}` : `${SITE_URL}/`;
    const head = headFor({
      url,
      title: hero.seoTitle || fallbackTitle,
      description: hero.seoDescription || fallbackDesc,
      image: hero.image || settings.logo,
      siteName,
    });
    // Search engines read the business once, from the home page.
    const jsonLd =
      route.path === ''
        ? `\n    <script type="application/ld+json">${JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FoodEstablishment',
            name: siteName,
            description: hero.seoDescription || fallbackDesc,
            url: `${SITE_URL}/`,
            ...(settings.logo ? { logo: settings.logo, image: settings.logo } : {}),
            ...(settings.phone ? { telephone: settings.phone } : {}),
            ...(settings.email ? { email: settings.email } : {}),
            ...(settings.location ? { address: settings.location } : {}),
            ...(settings.instagramUrl ? { sameAs: [settings.instagramUrl] } : {}),
            servesCuisine: ['Coffee', 'Matcha'],
            areaServed: 'SA',
          }).replace(/</g, '\\u003c')}</script>`
        : '';

    const html = applyHead(shell, head + jsonLd);
    const out = join(dist, route.file);
    await mkdir(dirname(out), { recursive: true });
    await writeFile(out, html, 'utf8');
    console.log(`prerender: /${route.file}`);
  }

  // Served by the host for unknown paths where it supports it; the app's own 404 page renders.
  await writeFile(
    join(dist, '404.html'),
    applyHead(shell, headFor({ url: `${SITE_URL}/404`, title: `Page not found | ${siteName}`, description: fallbackDesc, image: settings.logo, siteName, noindex: true })),
    'utf8',
  );

  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...ROUTES.map((r) =>
      [
        '  <url>',
        `    <loc>${esc(r.path ? `${SITE_URL}/${r.path}` : `${SITE_URL}/`)}</loc>`,
        `    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>`,
        `    <priority>${r.priority}</priority>`,
        '  </url>',
      ].join('\n'),
    ),
    '</urlset>',
    '',
  ].join('\n');
  await writeFile(join(dist, 'sitemap.xml'), sitemap, 'utf8');

  await writeFile(
    join(dist, 'robots.txt'),
    ['User-agent: *', 'Allow: /', '', `Sitemap: ${SITE_URL}/sitemap.xml`, ''].join('\n'),
    'utf8',
  );

  console.log('prerender: 404.html, sitemap.xml, robots.txt');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
