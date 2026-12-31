# Catcha — website

Marketing site for Catcha Coffee & Matcha. A React + Vite single-page app whose content
(copy, images, menu, FAQs, SEO tags) and inquiry form live in a Wix Headless site.

Live: https://headless-xrfhfwengtd-linabdulkarimm-140e.wix-site-host.com/

## Stack

- React 18, TypeScript, Vite 5, React Router (HashRouter)
- Lenis (smooth scroll), GSAP
- Content and form backend: Wix Headless (Wix Data collections, Wix Forms, CRM)

## Run locally

```powershell
cd "C:\Project\Wix\Catcha.sa"
npm install
npm run dev        # development server
npm run typecheck  # tsc --noEmit
npm run build      # typecheck + production build into dist/ + prerendered SEO files
npm run preview    # serve the production build
```

## Routes

Hash-based, because Wix static hosting has no single-page-app fallback:

| Page | URL |
| --- | --- |
| Home | `/#/` |
| Menu & Services | `/#/menu-services` |
| About | `/#/about` |
| Contact (inquiry form) | `/#/contact` |

Links inside the app use plain paths (`/contact`), and HashRouter adds the `#`. Do not write
`/#/contact` in a `Link` (it renders as `#/#/contact`). Same-page anchors such as `#inquiry`
or `#story` only scroll; they never change the route.

## Where content lives

- **Page copy, images, CTAs, SEO titles and descriptions:** Wix Data collections, read at runtime
  through `src/wix/content.tsx`. Collections: `SiteSettings`, `HomePage`, `AboutPage`,
  `MenuPage`, `ContactPage`, `Drinks`, `MenuCollections`, `EventTypes`, `Features`, `Faqs`,
  `Moments`, `Gallery`, `Occasions`.
- **Wix connection and form mapping:** `src/wix/config.ts` (site id, public client id, form id,
  and the field keys Wix uses when storing a submission).
- **Inquiry form:** `src/components/InquiryForm.tsx` and `src/wix/forms.ts`. Submissions are
  stored in Wix Forms & Submissions and create a CRM contact. The "Event Inquiry" automation
  emails the site owners.
- **Hard-coded UI labels** (not in the CMS): contact labels ("Email Us", "Call Us", …), the
  ticker words, and the 404 page text.

Field keys in `src/wix/config.ts` must match the form in the Wix dashboard. If a field is
rebuilt there, read the new keys from the form schema and update the file.

## Images

Photos come from Wix Media (`static.wixstatic.com`). `src/wix/media.ts` turns a stored value
into a URL. Clicking a photo in the main content opens it in a full-size viewer
(`src/components/Lightbox.tsx`). Hero, CTA-background and decorative images are excluded.

## Deploying to Wix

The build output is uploaded to the Wix Headless site with the drop endpoint.

1. `npm run build`
2. Get a token: `npx -y @wix/cli@latest token` (use the last line of the output).
3. Upload **every** file in `dist/`, each with its folder path. A file uploaded without its
   folder (for example `assets/x.css` sent as just `x.css`) is missing on the live site, and
   the page goes blank because the browser receives the 404 page instead of the CSS/JS.

```bash
cd dist
TOKEN=$(cd .. && npx -y @wix/cli@latest token 2>/dev/null | tail -1)
ARGS=(); while IFS= read -r f; do rel="${f#./}"; ARGS+=(-F "files=@${rel};filename=${rel}"); done < <(find . -type f | sort)
curl -s -X POST "https://www.wixapis.com/headless-business-setup/v1/headless-business/5fb0ea1b-a3d3-45e2-b02a-ebc10ad33ba6/drop" \
  -H "Authorization: $TOKEN" "${ARGS[@]}"
```

4. Check the asset URLs return `200` with `text/css` / `text/javascript`, then load the site.

Do not upload only part of `dist/`. The upload is not a full replace, so stale files can remain.

## Checks after a change

- Load each route directly (`/#/`, `/#/menu-services`, `/#/about`, `/#/contact`).
- Submit a test inquiry only when needed. It creates a Wix submission, a CRM contact and an
  owner email. Delete the test submission and contact afterwards.
- Check the photo viewer on desktop and on a phone-sized viewport.

## Notes

- `docs/` holds older reports (`SEO_REPORT.md`, `ASSET_INVENTORY.md`, `WIX_BACKEND.md`,
  `DEVELOPMENT_REPORT.md`). Some of them describe the earlier setup before the Wix CMS and
  hash routing; the code and this README are the current source of truth.
- `WIX_CLIENT_ID` is a public visitor identifier and is meant to ship in the bundle. Do not
  put private API keys or tokens in frontend code.
