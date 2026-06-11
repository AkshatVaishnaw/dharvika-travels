# Deployment Guide — Dharvika Tours & Travels

## Option 1: Vercel (Recommended)

1. Push to GitHub: `git push origin main`
2. Go to [vercel.com](https://vercel.com) → New Project → Import repo
3. Add environment variables from `.env.example`
4. Set custom domain: `dharvikatravels.in`
5. Deploy — Vercel auto-builds on every push to `main`

## Option 2: VPS / cPanel

```bash
npm run build
npm run start      # runs on port 3000
```

Use Nginx as reverse proxy:

```nginx
server {
    listen 80;
    server_name dharvikatravels.in www.dharvikatravels.in;
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Post-Deployment Checklist

- [ ] Replace `GTM-XXXXXXX` with real GTM container ID in `app/layout.tsx`
- [ ] Replace `G-XXXXXXXXXX` with real GA4 Measurement ID
- [ ] Replace `XXXXXXXXXXXXXXXXX` with real Meta Pixel ID
- [ ] Replace Google Maps embed URLs with real place IDs
- [ ] Add `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` for dynamic maps
- [ ] Upload `public/og-image.jpg` (1200×630px) for Open Graph
- [ ] Upload `public/logo.png` for schema markup
- [ ] Submit sitemap to Google Search Console: `https://dharvikatravels.in/sitemap.xml`
- [ ] Submit sitemap to Bing Webmaster Tools
- [ ] Verify Google Business Profile
- [ ] Set up Google Ads conversion tracking via GTM
- [ ] Set up Meta Pixel events via GTM
- [ ] Test Core Web Vitals with PageSpeed Insights
