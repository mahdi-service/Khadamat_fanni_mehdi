# AGENTS.md — Butan Service (بوتان سرویس)

Persian, right-to-left marketing site for a technical-services business in Shahr-e Qods, Tehran. Static content, no backend, no forms, no database.

## Architecture

- TanStack Start + React 19 with file routes in `src/routes/`; `src/routeTree.gen.ts` is generated at build time (do not edit).
- `src/routes/__root.tsx`: `<html lang="fa-IR" dir="rtl">`, global meta (title, description, OG, geo; no meta keywords), font + CSS imports.
- `src/routes/index.tsx`: home page; adds canonical URL and LocalBusiness + FAQPage JSON-LD.
- `src/routes/services/$slug.tsx`: per-service pages; loader looks up the slug and throws `notFound()` for unknown slugs; adds Service + BreadcrumbList JSON-LD.
- `src/components/HomePage.tsx`: hero, about (`#about`), services (`#services`), why us (`#why`), FAQ (`#faq`), contact (`#contact`).
- `src/components/ServicePage.tsx`, `NotFoundPage.tsx`.
- `src/components/SiteChrome.tsx`: Header (with mobile menu), Footer, MobileCallBar, CallButton, Logo, and the `img()` helper that builds Netlify Image CDN URLs.
- `src/components/Icon.tsx`: inline SVG icon set.
- `src/data/site.ts`: **single source of truth** for all copy — business info, services, reasons, FAQs, nav links.
- `public/img/`: AI-generated photos (hero.png, about.png). Always reference through `img(file, width)` so they are resized/converted to WebP.
- `public/robots.txt`, `public/sitemap.xml`: keep the sitemap in sync with `services` slugs.

## Conventions and decisions

- Contact is by phone only, by the owner's request. Do not add contact forms; every CTA uses `telHref` (`tel:+989012070185`). The phone is displayed in Persian digits inside `dir="ltr"` spans so it reads in the right order.
- Copy is written in natural Persian; avoid keyword stuffing. By the owner's request, "شهر قدس" appears only in the hero heading, contact/address details, footer address, page titles and JSON-LD — not in every heading, card or paragraph. Water-heater wording stays inside its own service card/page. Meta descriptions don't include the phone number.
- `CallButton` shows only its label by default; pass `withNumber` to display the phone (used only by the mobile call bar). The number is otherwise shown in the header, contact section, service-page sidebar and footer.
- Do not invent business facts (years of experience, customer counts, official brand-agency claims). Opening hours were given as "around 10 AM until late at night"; JSON-LD uses 10:00–23:00 daily as an approximation.
- Theme tokens (`navy-*`, `gold-*`, `cream`) and shared classes (`btn-gold`, `btn-outline`, `eyebrow`, `section-title`, `pattern-girih`) live in `src/styles.css` (Tailwind v4 `@theme`).
- Font: Vazirmatn Variable, self-hosted via `@fontsource-variable/vazirmatn` (no external font CDN).
- Mobile: a fixed bottom call bar shows below `sm`; the footer has extra bottom padding so it isn't covered.
- `site.url` is the Netlify subdomain; update it (plus robots/sitemap) if a custom domain is added.
- TypeScript stays on v6 because the Netlify adapter's build tooling depends on it.
