# SellandGrow website

Next.js (App Router) marketing site for SellandGrow, exported as static files.

- `npm run dev`: local dev server on http://localhost:3100
- `npm run build`: static export to `out/`, ready for Vercel, Netlify or GitHub Pages

## Where things live
- `content/site.ts`: all copy, plans, prices, launch-kit costs, FAQs and **contact details (fill in the TODOs)**
- `app/`: pages (`/`, `/social-media`, `/ai-reels`) and `globals.css` (design tokens at the top)
- `components/`: cursor, smooth scroll and reveals (`Motion.tsx`), nav and footer, and the page widgets

## Before launch
1. Fill in the WhatsApp number, email, phone and Instagram in `content/site.ts`. The contact form hands off to WhatsApp, or to email if WhatsApp is empty.
2. Confirm the domain (.in or .com).
3. Optional: connect the form to a CRM or form endpoint (see the TODO in `components/home/Closing.tsx`).
