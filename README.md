# BrandZen website

Next.js (App Router) site for BrandZen, the umbrella marketing agency ("Brand. Sell. Grow."), exported as static files and deployed to GitHub Pages on every push to `main`.

Live: https://priyanshurajroy4u.github.io/brandzen-website/

## Pages
- `/`: BrandZen home (services, Brand/Sell/Grow pillars, the Zen method, segments, team, FAQ, contact)
- `/sellandgrow/`: SellandGrow, the e-commerce segment (launch kit, plans from the pricing sheet, plan finder, RTO calculator)
- `/social-media/`, `/ai-reels/`: stand-alone services (custom quote)

## Editing
- `content/site.ts`: all copy, plans, prices and contact details
- `app/globals.css`: design tokens at the top (ink #0B0A12, saffron #FF7A2F, cream #F5F1E8; Sora + Instrument Serif)
- `components/Mark.tsx`: the ensō mark, generated from `brandzen/logo/brandzen-mark.svg`

## Commands
- `npm run dev`: http://localhost:3100
- `npm run build`: static export to `out/`

## Custom domain (later)
Add `public/CNAME`, set `BASE_PATH: ""` in `.github/workflows/deploy.yml`, set the domain in the repo's Pages settings, and fill `site.domain`.
