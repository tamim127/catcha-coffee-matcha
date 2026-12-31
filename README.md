<p align="center">
  <img src="public/images/catcha-logo.png" alt="Catcha Coffee & Matcha" width="320" />
</p>

<h1 align="center">Catcha — Coffee &amp; Matcha Website</h1>

<p align="center">
  Marketing site for Catcha Coffee &amp; Matcha, a beverage experience brand for events, catering and everyday rituals.<br/>
  Built as a React single-page app. Content and the inquiry form are powered by Wix Headless.
</p>

<p align="center">
  <a href="https://headless-xrfhfwengtd-linabdulkarimm-140e.wix-site-host.com/"><img alt="Live site" src="https://img.shields.io/badge/live-visit%20site-789b43?style=for-the-badge" /></a>
  <img alt="React 18" src="https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178c6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img alt="Vite 5" src="https://img.shields.io/badge/Vite-5-646cff?style=for-the-badge&logo=vite&logoColor=white" />
  <img alt="Wix Headless" src="https://img.shields.io/badge/Wix-Headless-0c6efc?style=for-the-badge" />
</p>

---

## Showcase

<table>
  <tr>
    <td width="50%"><img src="assets/site-images/hero-matcha-pour.jpg" alt="Matcha being poured over ice" /></td>
    <td width="50%"><img src="assets/site-images/cotton-candy-cup.jpg" alt="Pink cotton candy matcha cup" /></td>
  </tr>
  <tr>
    <td width="50%"><img src="assets/site-images/coconut-matcha-pour.jpg" alt="Matcha poured over a fresh coconut" /></td>
    <td width="50%"><img src="assets/site-images/date-matcha-latte.jpg" alt="Date matcha latte" /></td>
  </tr>
  <tr>
    <td width="50%"><img src="assets/site-images/event-guests-matcha.jpg" alt="Guests holding Catcha drinks at an event" /></td>
    <td width="50%"><img src="assets/site-images/iced-matcha-top.jpg" alt="Iced matcha from above" /></td>
  </tr>
</table>

### Pages

| Page | What it does |
| --- | --- |
| **Home** `/#/` | Hero, featured drinks, event catering, photo moments, closing call-to-action |
| **Menu & Services** `/#/menu-services` | Drink collections, event packages, gallery |
| **About** `/#/about` | Brand story, mission, vision, values, team |
| **Contact** `/#/contact` | Event inquiry form, contact channels, FAQ |

### Highlights

- **Photo viewer** — tap or click any photo in the main content to open it full-size.
- **Animated boot screen** — shows the brand logo and a matcha progress bar while content loads from Wix.
- **Live content** — copy, images, menu, FAQs and SEO tags are edited in the Wix CMS, no redeploy needed.
- **Inquiry form → CRM** — each submission is stored in Wix Forms, creates a CRM contact, and emails the owners.
- **Responsive, smooth scrolling** — tuned for desktop and phone, with Lenis smooth scroll.

---

## Quick start

```powershell
cd "C:\Project\Wix\Catcha.sa"
npm install
npm run dev        # development server
npm run typecheck  # TypeScript check
npm run build      # typecheck + production build into dist/ + prerendered SEO files
npm run preview    # serve the production build
```

## Stack

| Layer | Tools |
| --- | --- |
| UI | React 18, TypeScript, React Router (HashRouter), lucide-react |
| Build | Vite 5, a prerender script that writes SEO tags into `index.html`, `sitemap.xml` and `robots.txt` |
| Motion | Lenis (smooth scroll), GSAP |
| Content & forms | Wix Headless — Data collections, Forms & Submissions, CRM |

## Project structure

```
src/
  components/   Layout, Lightbox (photo viewer), InquiryForm, Blocks, Seo
  pages/        Home, MenuServices, About, Contact, NotFound
  wix/          Wix connection (config.ts), content loader, forms, media helpers
  motion/       Smooth scroll and pointer interactions
  *.css         Styles
assets/         Brand photos used for the site and README
public/images/  Logo and icons
scripts/        prerender.mjs (SEO + sitemap generation)
docs/           Older reports and handover notes
```

## Where content lives

- **Page copy, images, CTAs, SEO titles and descriptions** — Wix Data collections read at runtime
  through `src/wix/content.tsx`:
  `SiteSettings`, `HomePage`, `AboutPage`, `MenuPage`, `ContactPage`, `Drinks`,
  `MenuCollections`, `EventTypes`, `Features`, `Faqs`, `Moments`, `Gallery`, `Occasions`.
- **Wix connection and form mapping** — `src/wix/config.ts`.
- **Hard-coded UI labels** (not in the CMS) — contact labels, the ticker words and the 404 text.

Form field keys in `src/wix/config.ts` must match the form in the Wix dashboard. If a field is
rebuilt there, read the new keys from the form schema and update the file.

## Routes

The site uses hash routes, because Wix static hosting has no single-page-app fallback.

- In `Link` components write plain paths: `to="/contact"`. HashRouter adds the `#`.
- Same-page anchors such as `#inquiry` or `#story` only scroll and never change the route.

## Deploying to Wix

1. `npm run build`
2. Get a token: `npx -y @wix/cli@latest token` (use the last line of the output).
3. Upload **every** file in `dist/`, each with its folder path. A file uploaded without its
   folder (`assets/x.css` sent as just `x.css`) is missing on the live site and the page goes blank.

```bash
cd dist
TOKEN=$(cd .. && npx -y @wix/cli@latest token 2>/dev/null | tail -1)
ARGS=(); while IFS= read -r f; do rel="${f#./}"; ARGS+=(-F "files=@${rel};filename=${rel}"); done < <(find . -type f | sort)
curl -s -X POST "https://www.wixapis.com/headless-business-setup/v1/headless-business/5fb0ea1b-a3d3-45e2-b02a-ebc10ad33ba6/drop" \
  -H "Authorization: $TOKEN" "${ARGS[@]}"
```

4. Check that the CSS and JS URLs return `200` with `text/css` / `text/javascript`, then load the site.

Do not upload only part of `dist/`. The upload does not remove stale files.

## Checks after a change

- Open each route directly: `/#/`, `/#/menu-services`, `/#/about`, `/#/contact`.
- Test the photo viewer on desktop and on a phone-sized viewport.
- Submit a test inquiry only when needed. It creates a Wix submission, a CRM contact and an
  owner email — delete the test submission and contact afterwards.

## Notes

- `WIX_CLIENT_ID` is a public visitor identifier and is meant to ship in the browser bundle.
  Do not put private API keys or tokens in frontend code.
- `docs/` holds older reports. Some describe the setup before the Wix CMS and hash routing;
  the code and this README are the current source of truth.

---

<p align="center">
  <img src="public/images/catcha-icon.png" alt="" width="48" /><br/>
  <sub>Catcha Coffee &amp; Matcha — good sips, better moments.</sub>
</p>
