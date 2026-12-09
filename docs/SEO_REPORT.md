# SEO report

Titles and descriptions are set per page in `src/components/Seo.tsx`. They run in the browser only, so crawlers that do not execute JavaScript will see only the `index.html` defaults.

| Page | Route | Primary keyword | Title | Meta description |
|---|---|---|---|---|
| Home | `/` | Coffee and Matcha Catering | Catcha \| Coffee & Matcha Catering | Creative coffee and matcha beverage catering for weddings, private celebrations, gatherings and brand events. |
| Menu & Services | `/menu-services` | Coffee and Matcha Event Catering | Coffee & Matcha Menu and Catering Services \| Catcha | Browse Catcha's coffee and matcha menu and explore our event catering services. |
| About | `/about` | Coffee and Matcha Beverage Brand | About Catcha \| Coffee, Matcha & Memorable Experiences | Learn about Catcha, a coffee and matcha beverage brand that brings creativity, care and joy to gatherings. |
| Contact | `/contact` | Request a Beverage Catering Quote | Contact Catcha \| Request a Catering Quote | Request a coffee and matcha beverage catering quote from Catcha. |

## Heading structure
- Each page has one `h1`. Sections use `h2`, and cards use `h3`.

## Open items
- Prerender or server-render the routes for crawlers.
- Canonical URLs, sitemap and robots.txt once the production domain is confirmed.
- Open Graph image and URL.
- Image alt text is written for every photo. Review it with the client.
- Do not add business structured data until verified details are available.
