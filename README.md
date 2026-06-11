# Dharvika Tours & Travels — Premium Taxi Website

World-class transportation platform for Dharvika Tours & Travels, Indore's premium taxi service.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion |
| Icons | Lucide React |
| Font | Inter (Google Fonts) |
| SEO | Next.js Metadata API + JSON-LD Schema |
| Analytics | Google Tag Manager + Meta Pixel |

## Business Details

- **Phone / WhatsApp:** +91 7777888081
- **Email:** dharvikatravels@gmail.com
- **Address:** Office 508A, Vibrant Tower, AB Road, Indore, MP 452010
- **Instagram:** @dharvikatravels

## Quick Start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # start production server
```

## Pages (27 total)

| Route | Description |
|-------|-------------|
| `/` | Homepage — hero, fleet, booking, destinations, pricing, FAQ |
| `/about` | About Dharvika |
| `/services` | All 12 services |
| `/fleet` | 10-vehicle fleet showcase |
| `/routes` | All 14 outstation routes listing |
| `/routes/[slug]` | 14 individual route pages with FAQ + service schema |
| `/contact` | Contact info + Google Maps embed |
| `/faq` | 25 FAQs with FAQPage schema |
| `/sitemap.xml` | Auto-generated sitemap |
| `/robots.txt` | Auto-generated robots |

## Key Features

- Cinematic SVG hero: logo reveal → vehicle enters → headlights illuminate → content fades in
- **Choose Your Ride** — swipeable carousel, vehicle animates onto screen as if arriving for pickup
- **Interactive Booking Journey** — 3-step flow with animated SVG route line and moving vehicle dot
- Destination sections: Mahakal Darshan, Omkareshwar, Airport Transfer, Indore City Tour
- WhatsApp-first CTAs in every section, floating buttons, sticky mobile footer
- 14 outstation route pages with JSON-LD FAQ + Service schema for local SEO
- Organization schema in root layout for GEO/AEO optimization
- 27 statically pre-rendered pages — fast loading everywhere

## Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```env
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
NEXT_PUBLIC_META_PIXEL_ID=XXXXXXXXXXXXXXXXX
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your-key
```

## Git Workflow

```
main          ← production-ready tagged releases
development   ← active development, PRs merge here first
```

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for Vercel, VPS, and custom domain setup.
