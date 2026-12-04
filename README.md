# خدمات فنی مهدی — Butan Service website

The Persian-language (RTL) website for **خدمات فنی مهدی**, a technical services business in Shahr-e Qods, Tehran. It presents the business's services (water heaters, package boilers, evaporative and split air conditioners, water pumps, water tanks, gas appliances, plumbing and lever/"piano" faucets) and directs visitors to call **09012070185**. There are intentionally no contact forms — every call-to-action is a `tel:` link.

## What's on the site

- **Home page** (`/`): hero, about us, services grid, why choose us, FAQ, and contact (phone, address, hours, map links to Neshan and Google Maps).
- **Service pages** (`/services/<slug>`): one SEO-targeted page per service, each titled "… در شهر قدس".
- Sticky header with a call button, a fixed full-width call bar on phones, and a Persian 404 page.

## Local SEO

- `lang="fa-IR" dir="rtl"`, Persian titles/descriptions/keywords focused on "شهر قدس".
- JSON-LD structured data: `LocalBusiness` (HVAC/plumber) with address, phone, hours and service catalog, `FAQPage` on the home page, `Service` + `BreadcrumbList` on each service page.
- Canonical URLs, Open Graph tags, `robots.txt` and `sitemap.xml` in `public/`.

## Tech

- [TanStack Start](https://tanstack.com/start) (React 19, server-rendered) deployed on Netlify
- Tailwind CSS v4 with a navy and gold theme (`src/styles.css`)
- Vazirmatn variable font, self-hosted via `@fontsource-variable/vazirmatn`
- Images served through the Netlify Image CDN (`/.netlify/images`)

## Run locally

```bash
pnpm install
netlify dev        # or: pnpm dev
pnpm test
```

## Editing content

All text, phone number, address, hours, services, reasons and FAQs are in `src/data/site.ts`. If you add or rename a service, also update `public/sitemap.xml`. If the site moves to a custom domain, update `site.url` in `src/data/site.ts` and the URLs in `public/robots.txt` and `public/sitemap.xml`.
