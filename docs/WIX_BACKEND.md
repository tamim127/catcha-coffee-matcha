# Catcha on Wix — what is dynamic, and how to edit it

Site ID `5fb0ea1b-a3d3-45e2-b02a-ebc10ad33ba6` ·
[Dashboard](https://manage.wix.com/dashboard/5fb0ea1b-a3d3-45e2-b02a-ebc10ad33ba6) ·
Live: <https://headless-xrfhfwengtd-linabdulkarimm-140e.wix-site-host.com>

Every word, every photo and every form answer on the site now lives in Wix. Edit it in the Wix
dashboard, reload the site, and the change is there — no rebuild, no redeploy.

---

## Checklist

| # | Item | Status |
|---|---|---|
| 1 | Wix CMS (Wix Data) app installed | Done |
| 2 | Wix Forms app installed | Done |
| 3 | All 38 site photos + the logo uploaded to Wix Media | Done |
| 4 | 13 CMS collections created, page by page | Done |
| 5 | All page copy seeded into the CMS (33 sections + 67 content rows) | Done |
| 6 | Collections readable by site visitors, writable only by the owner | Done |
| 7 | "Event Inquiry" form created in Forms & Submissions | Done |
| 8 | The site's inquiry form submits into Wix (no more "not connected") | Done |
| 9 | Email automation on every submission | Done — already active |
| 10 | Form labels, placeholders and Event Type choices read from Wix | Done |
| 11 | React app reads all text, images and lists from the CMS at runtime | Done |
| 12 | Logo, phone, Instagram and footer line read from `SiteSettings` | Done |
| 13 | Photos served from the Wix CDN, not bundled with the site | Done |
| 14 | Built, deployed and verified on the live site | Done |
| 15 | Every page reachable by direct link (no 404 on `/about`) | Done |
| 16 | Per-page title, description, canonical, Open Graph and Twitter tags | Done |
| 17 | `robots.txt`, `sitemap.xml` and business structured data | Done |
| 18 | Content load retries, and fails to a branded screen with a retry button | Done |
| 19 | Accessibility: alt text, link names, heading order, skip link, landmarks | Done |
| 20 | Mobile checked at 375px — no sideways scroll, menu and form work | Done |

Verified live: a heading changed in the CMS appeared on the live site on the next reload, and a
form filled in on the live site arrived in Forms & Submissions (both test rows removed afterwards).

### Page URLs

Wix serves uploaded files exactly as they are and does not fall back to `index.html`, so a
single-page app 404s on a direct hit. `/about/` is redirected to `/about`, which then 404s, so a
folder index does not work either. The pages are therefore real files at the paths the links use:

| Page | URL |
|---|---|
| Home | `/` |
| Menu & Services | `/menu-services.html` |
| About | `/about.html` |
| Contact | `/contact.html` |

`scripts/prerender.mjs` writes them after `vite build`, each with that page's own SEO tags read
from the CMS. Add a page by adding a row to `ROUTES` there and a `<Route>` in `src/App.tsx`.

### Still to do, when you are ready

- **Contact details.** `SiteSettings.email` and `SiteSettings.location` are empty, so the site
  hides those lines. Fill them in and they appear.
- **Custom domain.** Connect it in the Wix dashboard, then rebuild with the domain so the canonical
  URLs, `sitemap.xml` and `robots.txt` point at it:
  `SITE_URL=https://catcha.sa npm run build`
- **The "Built on Wix Headless" badge** at the bottom of the live site is Wix's own; it goes away on
  a paid Wix plan.
- A few `AppId ... does not expose function correctly` errors appear in the browser console. They
  come from Wix's own injected site scripts, not from this site's code.

---

## Where to edit what

**Dashboard → Content Manager**

| Collection | What it controls |
|---|---|
| `SiteSettings` | Brand name, phone number, email, location, Instagram, logo, footer line |
| `HomePage` | The 7 sections of the home page |
| `AboutPage` | The 10 sections of the About page |
| `MenuPage` | The 7 sections of Menu & Services |
| `ContactPage` | The 8 sections of Contact |
| `Drinks` | The drink cards (label, name, photo, category, colour) |
| `MenuCollections` | The 4 category cards on Menu & Services |
| `EventTypes` | The event-type chips (`scope`: `home` or `menu`) |
| `Features` | Icon + title + text lists (`group` says which list) |
| `Faqs` | The Contact page questions |
| `Moments` | The tilted photo carousel |
| `Gallery` | The photo groups on About and Menu (`group` says which) |
| `Occasions` | The 4 occasion cards on Contact |

**Dashboard → Forms & Submissions → Event Inquiry** — the form's labels, placeholders, required
fields and the Event Type choices. The site reads them live, so a change there changes the form on
the site.

**Dashboard → Automations → "New submission received for Event Inquiry"** — the email that goes out
on every submission. It is active, goes to the site owner, and replies go straight to the person who
filled in the form. "Receive notification when a form is submitted" adds the dashboard alert.

### Section fields

Every page section row has the same fields, so they all edit the same way:

`sectionKey` (do not change — it is how the page finds the row) · `sectionName` (the label you see in
the list) · `eyebrow` · `heading` · `body` · `aside` · `ctaLabel` / `ctaUrl` · `ctaLabel2` /
`ctaUrl2` · `image` / `imageAlt` · `image2` / `image2Alt` · `seoTitle` / `seoDescription` · `order`.

### Heading styling

Headings keep the brand's two accents with a small markup:

| You type | You get |
|---|---|
| `*Better*` | the pink script font |
| `_for Life's Special Events_` | the italic serif |
| a new line | a line break |

So `Good sips.` + newline + `*Better* moments.` renders as the home page headline.

### Icons

`Features`, `EventTypes` and `Occasions` have an `icon` field. Use one of:
`CalendarCheck`, `CalendarDays`, `ClipboardList`, `Coffee`, `ConciergeBell`, `CupSoda`, `Gem`,
`Gift`, `Heart`, `HeartHandshake`, `Layers`, `Lightbulb`, `Megaphone`, `MessageCircle`,
`SlidersHorizontal`, `Smile`, `Sparkles`, `Star`, `Users`. An unknown name falls back to `Sparkles`.

### Images

Pick any picture from the Media Manager, or paste an image URL. Both work — the site understands
the Media Manager's own `wix:image://` references as well as plain links.

---

## How it works in the code

| File | Role |
|---|---|
| `src/wix/config.ts` | Site id, public OAuth client id, form id, field keys, collection names |
| `src/wix/client.ts` | Mints and caches a visitor token; calls the Wix REST API |
| `src/wix/content.tsx` | Loads all 13 collections once per visit; hooks the pages use |
| `src/wix/forms.ts` | Reads the live form schema; creates submissions |
| `src/wix/media.ts` | Turns a CMS image field into a URL |
| `src/components/Rich.tsx` | Renders the `*script*` / `_italic_` / newline markup |
| `src/components/Icon.tsx` | Maps an icon name to its icon |
| `scripts/prerender.mjs` | Writes the route files, 404.html, sitemap.xml and robots.txt after the build |

The client id in `config.ts` is public by design: it only ever mints a visitor token, which can read
these collections and create a form submission. It gives no dashboard access.

The site waits for the content before drawing a page (the pink loading screen), because the
entrance animations split each heading into per-word spans once a page is on screen.

## Deploying a code change

```
npm run build
cd dist
curl -X POST "https://www.wixapis.com/headless-business-setup/v1/headless-business/5fb0ea1b-a3d3-45e2-b02a-ebc10ad33ba6/drop" \
  -H "Authorization: $(cd .. && npx -y @wix/cli@latest token | tail -3 | head -1)" \
  -F "files=@index.html;filename=index.html" ...
```

A drop replaces the whole file set, so send every file in `dist`.

Content changes need none of this — they are live as soon as they are saved in the CMS.
