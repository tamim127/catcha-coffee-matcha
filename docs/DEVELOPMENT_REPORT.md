# Development report — Catcha website (first build)

## Completed
- Vite + React 18 + TypeScript (strict) app, React Router with four routes: `/`, `/menu-services`, `/about`, `/contact` (+ 404).
- Design tokens from the brand palette in `src/styles.css`.
- Global header (desktop nav + mobile menu toggle), footer with Instagram link and conditional contact details, skip link, focus styles.
- Lenis smooth scroll driven by the GSAP ticker, with ScrollTrigger refresh on load. Disabled under reduced motion.
- Scroll reveal animations (`src/motion/Reveal.tsx`) using `gsap.context` for cleanup. Content is visible if motion is reduced.
- All four pages built from real Catcha photography (see `ASSET_INVENTORY.md`).
- Product catalogue and event services as typed data (`src/data/`).
- Menu filtering (accessible toggle buttons), anchor navigation, FAQ via native `<details>`.
- Inquiry form: React Hook Form + Zod, with validation for name, email, phone, date (today or later), guest count (positive integer), event type, details, and a honeypot field.
- Form service layer (`src/services/inquiryService.ts`). With no endpoint configured, it reports "not connected" and never shows a success message.
- `npm run build` (typecheck + production build) passes. The home page renders in the browser with no console errors.

## Not completed (from the full brief)
- **Three.js / React Three Fiber:** not implemented. The brief marks 3D as optional, and no accurate product model exists.
- **Horizontal pinned product carousel, custom cursor, liquid page transitions, GLSL shaders, magnetic buttons, product modal, lightbox:** not implemented. Layouts are static grids with reveal motion.
- **Loading screen, scroll progress indicator:** not implemented.
- **Playwright / Lighthouse / axe testing:** not run. Only the home page was visually checked. Mobile breakpoints are styled but not screenshot-tested.
- **Image optimisation:** images are original JPEGs copied as-is. No WebP/AVIF or responsive `srcset` yet.
- **SEO:** page titles and meta descriptions are set client-side only. Prerendering or a Wix-side SEO setup is required for crawlers to see them (see `SEO_REPORT.md`).
- **Other docs:** only the files listed in `HANDOVER_GUIDE.md` are written. The brand, strategy, mind-map, SMART and business documents from the brief were not created.

## Decisions and assumptions
- Brand photography only. No stock or placeholder images.
- Photos that show third-party products (Dior, Summer Fridays, a Jo Malone-style perfume bottle, Amanda-branded cream) were excluded, per the brief's rule against implying partnerships.
- Reference-mockup contact details (Dubai location, +971 number, example emails) were **not** used. `siteConfig.ts` leaves them `null`.
- Menu prices, ingredients and availability are not published.
- Event categories and service descriptions are provisional and live in `src/data/services.ts`.
- Product names come from menu boards visible in the photos. Some product descriptions are draft copy.
- Mission and vision text is taken from the brief. Brand story copy is generic and contains no founding date, founder or achievements.
