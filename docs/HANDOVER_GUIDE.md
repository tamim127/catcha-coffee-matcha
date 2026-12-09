# Handover guide

## Run locally
```powershell
cd "C:\Project\Wix\Catcha.sa"
npm install
npm run dev        # development server
npm run build      # typecheck + production build into dist/
npm run preview    # serve the production build
```

## Where to edit content
- `src/data/siteConfig.ts` — contact details (leave `null` until verified), Instagram link, inquiry endpoint.
- `src/data/products.ts` — menu items (names, categories, draft descriptions). No prices.
- `src/data/services.ts` — event categories (provisional).
- `src/data/assets.ts` — image registry. Add an entry here before referencing an image.
- Page copy lives inside `src/pages/*.tsx`. Move it to a content file if the client will edit it often.

## Inquiry form
- Validation is in `src/schemas/inquiry.ts`.
- Submission goes through `src/services/inquiryService.ts`.
- **Backend is not connected.** With `inquiryEndpoint` set to `null`, the form shows a "not connected" message and does not report success.
- To connect: point `inquiryEndpoint` at a server-side endpoint you control, or build a Wix backend (for example, a Wix Forms/CRM integration called from a backend function). Do not place private API keys in frontend code.

## Pending client information
- Verified business email, phone, WhatsApp number and service location.
- Confirmation of the event categories and the beverage-bar service scope.
- Confirmation of menu descriptions and product names.
- Written consent for photos of people.
- Production domain, for canonical URLs and the sitemap.

## Hosting and Wix notes
- This is a React single-page app. It is **not** a native Wix site. Do not describe it as one.
- Options: host the built `dist/` folder on any static host (the routes need a rewrite to `index.html`), or embed it in Wix via an external page or iframe. Confirm the approach before deploying.
- Client-rendered titles and meta tags are not visible to all crawlers. Plan prerendering or a server-rendered route before relying on SEO.
- Nothing has been published, purchased or connected to a Wix account.

## Known gaps
See `DEVELOPMENT_REPORT.md`.
