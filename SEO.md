# SEO Guide — Dharvika Tours & Travels

## Implemented

### Technical SEO
- `app/sitemap.ts` — auto-generates XML sitemap (27 URLs)
- `app/robots.ts` — robots.txt with sitemap reference
- Next.js Metadata API — unique title + description per page
- `metadataBase` set to `https://dharvikatravels.in`
- Open Graph + Twitter Card meta on all pages
- Canonical URLs via `alternates.canonical`

### Schema Markup (JSON-LD)
- **Organization / LocalBusiness** — root layout (sitewide)
- **FAQPage** — homepage FAQ section + `/faq` page
- **Service + FAQPage** — each of 14 route landing pages

### On-Page SEO
- H1 on every page targeting primary keyword
- Route pages: `{From} to {To} Taxi | Cab Service {Fare} | Dharvika`
- 14 individual route pages covering all major Indore outstation routes

## Target Keywords

| Keyword | Page |
|---------|------|
| Taxi service Indore | `/` |
| Cab service Indore | `/` |
| Airport taxi Indore | `/` |
| Indore to Ujjain taxi | `/routes/indore-to-ujjain` |
| Indore to Omkareshwar taxi | `/routes/indore-to-omkareshwar` |
| Mahakal taxi service | `/routes/indore-to-ujjain` |
| Tempo Traveller rental Indore | `/fleet` |
| Innova Crysta rental Indore | `/fleet` |
| Fortuner rental Indore | `/fleet` |
| Urbania rental Indore | `/fleet` |

## Local SEO Actions Required

1. **Google Business Profile** — verify and optimize at business.google.com
2. **NAP Consistency** — Name, Address, Phone must match exactly everywhere
3. **Google Reviews** — request reviews from every satisfied customer
4. **Local Citations** — list on JustDial, Sulekha, IndiaMART, Yelp India
5. **Google Maps Embed** — update embed URLs with real Place ID

## AEO / GEO (AI Search Optimization)

The website is structured with clear entity definitions for AI engines:
- Business name, type, location clearly stated in schema
- Service area explicitly defined (Madhya Pradesh)
- 25 FAQs covering common traveler questions
- Concise answer blocks matching voice search patterns
- Each route page answers "What is the fare from X to Y?"

## Content Updates Recommended

- Add blog: "Best Places to Visit Near Indore", "Mahakal Darshan Guide", etc.
- Add video testimonials section
- Add photo gallery from real trips
- Update pricing quarterly
