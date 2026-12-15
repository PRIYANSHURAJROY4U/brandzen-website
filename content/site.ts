// Single source of truth for site copy, plans and prices.
// BrandZen is the umbrella agency. Sell and Grow is its e-commerce segment;
// Sell and Grow prices and plans come from the Sell and Grow pricing sheet.
// Swap this file for a CMS / API fetch later without touching components.

export const site = {
  name: "BrandZen",
  handle: "@brandzen4u",
  domain: "brandzen.in",
  tagline: "Brand. Sell. Grow.",
  // Empty values are hidden on the site.
  contact: {
    whatsapp: "918340388583", // digits only with country code
    email: "", // TODO: add later
    phone: "+91 83403 88583",
    instagram: "https://www.instagram.com/brandzen4u/",
    city: "India",
  },
  // Contact form delivery (FormSubmit, no account). Enquiries arrive at this inbox.
  // After the first submission FormSubmit emails an "Activate" link; once activated
  // you can swap the address here for the random alias string they send.
  formEndpoint: "https://formsubmit.co/ajax/priyanshufind4u@gmail.com",
};

/* ================= BrandZen (umbrella) ================= */

export const capabilities = [
  "Brand identity", "Social media", "Meta Ads", "Google Ads", "Local SEO", "Websites",
  "AI reels", "Influencer marketing", "E-commerce launch", "WhatsApp retention", "Content strategy", "Google Business Profile",
];

export type Pillar = { k: "brand" | "sell" | "grow"; word: string; line: string; items: string[] };
export const pillars: Pillar[] = [
  { k: "brand", word: "Brand.", line: "Look like the brand people already trust.", items: ["Brand strategy & positioning", "Logo & visual identity", "Brand voice & messaging", "Websites & landing pages"] },
  { k: "sell", word: "Sell.", line: "Turn attention into orders, leads and walk-ins.", items: ["Meta & Google Ads", "E-commerce launch (Sell and Grow)", "Local SEO & Google Business Profile", "Conversion-focused pages"] },
  { k: "grow", word: "Grow.", line: "Keep the momentum compounding, month after month.", items: ["Social media & content", "AI reels & short video", "Influencer campaigns", "WhatsApp retention & CRM"] },
];

export const services = [
  { k: "brand", title: "Brand identity", body: "Positioning, logo, colours, type and a voice that makes you instantly recognisable.", href: "#contact" },
  { k: "social", title: "Social media & content", body: "Calendars, design, reels and posting, run every month so your feed never goes quiet.", href: "/social-media/" },
  { k: "ads", title: "Ads that bring customers", body: "Instagram, Facebook and Google ads that bring real enquiries and sales at a cost that makes sense.", href: "#contact" },
  { k: "seo", title: "Local SEO", body: "Google Business Profile, reviews and local search so nearby customers find you first.", href: "#contact" },
  { k: "ecom", title: "E-commerce growth", body: "We set up your online store, run ads that make profit and cut returned orders, through Sell and Grow.", href: "/sellandgrow/" },
  { k: "reels", title: "AI reels", body: "Scroll-stopping product reels and explainers, made with AI and directed by people.", href: "/ai-reels/" },
  { k: "web", title: "Websites", body: "Fast, good-looking sites and landing pages designed to turn visits into enquiries.", href: "#contact" },
];

export const bzProblems = [
  { q: "Nobody remembers our brand.", a: "We sharpen your positioning and build an identity people recognise in one scroll." },
  { q: "We post every day but nothing happens.", a: "A content system built on hooks, formats and goals, with monthly reviews of what actually worked." },
  { q: "Our ads burn money.", a: "We rebuild your ads around real enquiries and profit, try new ad designs every week and stop what doesn’t pay." },
  { q: "Local customers can’t find us on Google.", a: "Google Business Profile, reviews and local SEO so you show up when people nearby search." },
  { q: "We want to start selling online.", a: "Sell and Grow, our e-commerce arm, launches your store and runs profit-first ads from day one." },
  { q: "We need more content than we can shoot.", a: "AI reels give you a steady stream of on-brand video without a full shoot every time." },
];

export const method = [
  { n: "01", title: "Listen", body: "Understand your business, customers, margins and competitors before touching anything.", tools: ["Audit", "Research"] },
  { n: "02", title: "Position", body: "Find the sharpest angle and shape a brand people remember.", tools: ["Strategy", "Identity"] },
  { n: "03", title: "Build", body: "Website, store, profiles, tracking and content engine, set up properly.", tools: ["Website", "Google Profile"] },
  { n: "04", title: "Launch & test", body: "Campaigns and content go live. Hooks, offers and audiences are tested every week.", tools: ["Ads", "Reels"] },
  { n: "05", title: "Grow", body: "Scale what works, bring customers back, and report it all in plain language.", tools: ["WhatsApp", "Reports"] },
];

// Pitch decks: PDFs and cover JPGs in public/decks, made by D:\Claude-Projects\brandzen\pitch-decks.
export const decks = [
  { slug: "brandzen-agency", title: "BrandZen overview", slides: 9, blurb: "Everything we do, who we work with and how." },
  { slug: "brandzen-ecommerce", title: "E-commerce & D2C", slides: 8, blurb: "Store launch, profit-first ads, fewer returns." },
  { slug: "brandzen-restaurants", title: "Restaurants & cafes", slides: 8, blurb: "Reels, ads and local search that fill tables." },
  { slug: "brandzen-clinics", title: "Clinics", slides: 8, blurb: "Content and ads that build patient trust." },
  { slug: "brandzen-salons", title: "Salons", slides: 8, blurb: "Transformation reels that fill weekday chairs." },
  { slug: "brandzen-hotels-travel", title: "Hotels & travel", slides: 8, blurb: "More direct bookings, fuller departures." },
  { slug: "brandzen-real-estate", title: "Real estate", slides: 8, blurb: "Lead ads and follow-up that bring site visits." },
  { slug: "brandzen-political-campaigns", title: "Political campaigns", slides: 12, blurb: "Your message on every phone in the constituency." },
];

export const bzFaqs = [
  { q: "What does BrandZen do?", a: "We’re a full-service marketing agency: brand identity, social media, performance ads, local SEO, websites and AI reels. Our e-commerce arm, Sell and Grow, focuses on online sellers." },
  { q: "How is BrandZen different from Sell and Grow?", a: "BrandZen is the umbrella. Sell and Grow is the BrandZen team that only works with e-commerce sellers, with fixed monthly plans built for online stores." },
  { q: "How much does it cost?", a: "Sell and Grow plans start at ₹4,999/month. Branding, social, ads and AI reels are quoted on what you need. Tell us your goals and we’ll send a clear, fixed quote." },
  { q: "Who is on the team?", a: "A small, senior team from India’s tier-1 colleges with hands-on experience in marketing, content and e-commerce." },
  { q: "Is there a lock-in?", a: "No long contracts. Retainers are monthly. We earn the next month with results." },
  { q: "Can I start with just one service?", a: "Yes. Many clients start with social media, ads or a brand refresh and add more as they grow." },
];

/* ================= Sell and Grow (e-commerce segment) ================= */

export const platforms = [
  "Meta Ads", "Google Ads", "Shopify", "WooCommerce", "Razorpay", "Shiprocket",
  "WhatsApp", "Instagram", "YouTube", "Meta Pixel", "Google Analytics", "Marketplaces",
];

export const usps = [
  { k: "profit", title: "Ads that make profit", body: "We judge every campaign on what you actually keep after ad spend, returns and shipping." },
  { k: "rto", title: "Fewer returned orders (RTO)", body: "We confirm COD orders, avoid risky pin codes and pick better couriers, so fewer parcels come back." },
  { k: "lab", title: "Fresh ads every week", body: "We keep testing new ad designs, hooks and offers. What works gets more budget, what doesn’t stops fast." },
  { k: "launch", title: "Complete seller launch service", body: "Domain, store, payments, shipping, pixel and first campaign, done as one package." },
  { k: "dash", title: "Clear numbers, always", body: "One simple live view of spend, orders, returns and profit. No confusing reports." },
  { k: "crm", title: "Customers who come back", body: "WhatsApp and email messages that turn first-time buyers into repeat customers." },
  { k: "ops", title: "One team for everything", body: "Ads, store, shipping and creatives handled by one team, so nothing falls through the cracks." },
];

export const problems = [
  { q: "We spend on ads but profit doesn’t move.", a: "We work out the real profit on each product, then stop spending on ads that sell at a loss." },
  { q: "Too many COD orders come back.", a: "We confirm orders before shipping, filter risky pin codes, nudge buyers to prepay and pick better couriers." },
  { q: "Our creatives stop working after a week.", a: "We launch fresh ad designs every week, so your ads never go stale." },
  { q: "We want to sell online but don’t know where to start.", a: "The launch kit sets up domain, store, Razorpay, Shiprocket, pixel and your first campaign." },
  { q: "Our agency sends reports we can’t read.", a: "You get a live dashboard and a plain-language growth review every month." },
  { q: "Customers buy once and never return.", a: "WhatsApp retention flows, win-back offers and post-purchase journeys." },
];

export const stages = [
  { n: "01", title: "Understand", body: "We study your products, margins, returns and competitors to learn who buys and why.", tools: ["Analytics", "Marketplaces"] },
  { n: "02", title: "Plan", body: "We pick your best products, prices, channels and a budget that protects profit.", tools: ["Meta", "Google"] },
  { n: "03", title: "Launch", body: "Store, payments, shipping and sales tracking, all set up and connected.", tools: ["Shopify", "Razorpay", "Shiprocket"] },
  { n: "04", title: "Test & improve", body: "New ads, better product pages and fewer returned COD orders, improved every week.", tools: ["Instagram", "YouTube"] },
  { n: "05", title: "Grow", body: "Put more behind what works, track profit per product and bring buyers back on WhatsApp.", tools: ["WhatsApp", "CRM"] },
];

export type Plan = {
  id: "launch" | "growth" | "scale";
  name: string;
  price: number;
  for: string;
  features: string[];
  note: string;
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    id: "launch", name: "Launch Partner", price: 4999,
    for: "For sellers starting their online business.",
    features: ["Meta Ads management", "Basic campaign strategy", "4 static creatives / month", "Basic performance report", "Website and catalogue support", "Monthly growth review"],
    note: "Ad spend, website development and third-party costs extra.",
  },
  {
    id: "growth", name: "Growth Partner", price: 6999, featured: true,
    for: "For sellers who already have products and want consistent online sales.",
    features: ["Meta Ads management", "Google Ads management", "8 creative deliverables / month", "Weekly performance monitoring", "Website optimisation", "RTO and COD performance analysis", "Monthly profitability report", "Dedicated account manager"],
    note: "Ad spend, major website development and third-party costs extra.",
  },
  {
    id: "scale", name: "Scale Partner", price: 9999,
    for: "For established sellers looking to scale.",
    features: ["Meta and Google Ads management", "12–16 creative deliverables / month", "Advanced creative testing", "CRO and landing-page optimisation", "SKU-level profitability tracking", "RTO, COD and logistics analysis", "WhatsApp retention strategy", "Weekly business review", "Dedicated growth manager"],
    note: "Ad spend and third-party costs extra.",
  },
];

// Comparison rows: which plans include what.
export const compare: { row: string; launch: string | boolean; growth: string | boolean; scale: string | boolean }[] = [
  { row: "Meta Ads", launch: true, growth: true, scale: true },
  { row: "Google Ads", launch: false, growth: true, scale: true },
  { row: "Creatives / month", launch: "4 static", growth: "8", scale: "12–16" },
  { row: "Reporting", launch: "Monthly", growth: "Weekly monitoring", scale: "Weekly business review" },
  { row: "RTO & COD analysis", launch: false, growth: true, scale: "+ logistics" },
  { row: "Profitability tracking", launch: false, growth: "Monthly report", scale: "SKU-level" },
  { row: "CRO / landing pages", launch: false, growth: "Website optimisation", scale: true },
  { row: "WhatsApp retention", launch: false, growth: false, scale: true },
  { row: "Your point person", launch: "Growth review", growth: "Account manager", scale: "Growth manager" },
];

// Launch kit: third-party costs (indicative, from the sheet).
export type KitOption = { label: string; monthly: number; yearly: number; note?: string };
export const kit = {
  services: [
    "Domain registration", "Shopify / WooCommerce website", "Product uploads", "Razorpay integration",
    "Shiprocket integration", "Meta Pixel & conversion tracking", "First campaign setup",
    "Creatives & listings (banners + videos)", "Dedicated growth consulting",
  ],
  domain: [
    { label: ".in domain", monthly: 0, yearly: 575, note: "≈ first year, one registrar" },
    { label: ".com domain", monthly: 0, yearly: 1300, note: "≈ per year, one registrar" },
  ] as KitOption[],
  store: [
    { label: "Shopify Basic (annual)", monthly: 1499, yearly: 0, note: "billed annually" },
    { label: "Shopify Basic (monthly)", monthly: 1994, yearly: 0, note: "billed monthly" },
  ] as KitOption[],
  shipping: [
    { label: "Shiprocket Lite", monthly: 0, yearly: 0, note: "free" },
    { label: "Shiprocket Business", monthly: 199, yearly: 0 },
    { label: "Shiprocket Advanced", monthly: 499, yearly: 0 },
    { label: "Shiprocket Pro", monthly: 799, yearly: 0 },
  ] as KitOption[],
  razorpay: { setup: 0, amc: 0, fee: 0.02 },
};

export const faqs = [
  { q: "Is ad spend included in the monthly fee?", a: "No. The plan fee covers our management, strategy and creatives. Ad spend is paid directly to Meta or Google from your account, so you always own it and see it." },
  { q: "Do you build the website too?", a: "Yes. The launch kit covers a Shopify or WooCommerce store with product uploads, Razorpay and Shiprocket. Major custom website development is quoted separately." },
  { q: "Who is actually on my account?", a: "A small team from India’s tier-1 colleges with hands-on experience running e-commerce, ads and content. Growth and Scale plans get a dedicated manager." },
  { q: "Is there a lock-in?", a: "Plans are monthly. We earn the next month with results and a clear review, not a contract." },
  { q: "Can I take only social media or only AI reels?", a: "Yes. Social media management, influencer campaigns and AI reels are available on their own. See the dedicated pages." },
  { q: "How fast can a new store go live?", a: "That depends on your catalogue size and approvals, but the launch kit is built to get you selling fast. We share a timeline after the first call." },
];

export const social = {
  services: [
    { t: "Content & posting", d: "Monthly calendar, design, captions and scheduled posting across Instagram and Facebook." },
    { t: "Boosting & paid reach", d: "Boost the posts that already work. Targeted to buyers, not just likes." },
    { t: "Influencer marketing", d: "Find, brief and manage creators who fit your brand, from nano to macro." },
    { t: "Reels & shoots", d: "Short-form video planned for hooks, shot and edited for the feed." },
    { t: "Community management", d: "Replies, DMs and comments handled so no lead goes cold." },
    { t: "Monthly insight report", d: "What grew, what didn’t and what we’ll change next month." },
  ],
  tiers: [
    { name: "Nano", range: "1K–10K followers", best: "High trust, local reach and authentic reviews. Great for product seeding." },
    { name: "Micro", range: "10K–100K followers", best: "Niche communities with strong engagement. The sweet spot for D2C sales." },
    { name: "Mid-tier", range: "100K–500K followers", best: "Reach plus credibility. Good for launches and category awareness." },
    { name: "Macro", range: "500K+ followers", best: "Mass awareness moments. Best paired with ads to capture the demand." },
  ],
};

export const aiReels = {
  formats: [
    { t: "Product showcase", d: "Your product, animated with motion graphics, captions and a clear offer." },
    { t: "Explainer reels", d: "Voice-led explainers in English, Hindi or Hinglish that teach and sell." },
    { t: "UGC-style ads", d: "Testimonial-style scripts and edits that feel native to the feed." },
    { t: "Festive & sale drops", d: "Fast-turnaround reels for Diwali, sale days and launches." },
  ],
  steps: [
    { t: "Brief", d: "Share your product, audience and offer. Two minutes on a form or a call." },
    { t: "Script", d: "We write hooks and scripts built for the first three seconds." },
    { t: "Generate", d: "AI visuals, voiceover and motion, directed and checked by humans." },
    { t: "Deliver", d: "Ready-to-post 9:16 files with captions, plus versions for ads." },
  ],
};
