// Single source of truth for site copy, plans and prices.
// Prices and plan contents come from the SellandGrow pricing sheet.
// Swap this file for a CMS / API fetch later without touching components.

export const site = {
  name: "SellandGrow",
  domain: "", // TODO: add once purchased (then add public/CNAME and drop the basePath)
  tagline: "Sell more. Grow smarter.",
  // Empty values are hidden on the site.
  contact: {
    whatsapp: "918340388583", // digits only with country code
    email: "", // TODO: add later
    phone: "+91 83403 88583",
    instagram: "", // TODO: add later (full profile URL)
    city: "India",
  },
};

export const platforms = [
  "Meta Ads", "Google Ads", "Shopify", "WooCommerce", "Razorpay", "Shiprocket",
  "WhatsApp", "Instagram", "YouTube", "Meta Pixel", "Google Analytics", "Marketplaces",
];

export const usps = [
  { k: "profit", title: "Profitability-first marketing", body: "We judge campaigns on margin after ad spend, returns and shipping, not on vanity ROAS." },
  { k: "rto", title: "RTO reduction management", body: "COD confirmation, pin-code risk and courier mix, so fewer parcels come back." },
  { k: "lab", title: "Creative testing lab", body: "Hooks, formats and offers tested in structured rounds. Winners scale, losers stop fast." },
  { k: "launch", title: "Complete seller launch service", body: "Domain, store, payments, shipping, pixel and first campaign, done as one package." },
  { k: "dash", title: "Transparent performance dashboard", body: "One live view of spend, orders, RTO and profit. No PDF reports hiding the numbers." },
  { k: "crm", title: "Retention and CRM management", body: "WhatsApp and email flows that turn first orders into repeat buyers." },
  { k: "ops", title: "Integrated growth operations", body: "Ads, store, logistics and creatives run by one team that talks to each other." },
];

export const problems = [
  { q: "We spend on ads but profit doesn’t move.", a: "We rebuild targets around contribution margin per SKU, then cut spend that sells at a loss." },
  { q: "Too many COD orders come back.", a: "RTO playbook: order confirmation, risky pin-code filters, prepaid nudges and courier analysis." },
  { q: "Our creatives stop working after a week.", a: "A testing lab ships fresh hooks every cycle, so fatigue is caught before ROAS drops." },
  { q: "We want to sell online but don’t know where to start.", a: "The launch kit sets up domain, store, Razorpay, Shiprocket, pixel and your first campaign." },
  { q: "Our agency sends reports we can’t read.", a: "You get a live dashboard and a plain-language growth review every month." },
  { q: "Customers buy once and never return.", a: "WhatsApp retention flows, win-back offers and post-purchase journeys." },
];

export const stages = [
  { n: "01", title: "Find the intent", body: "Audit your catalogue, margins, RTO and competitors. Find who buys and why.", tools: ["Analytics", "Marketplaces"] },
  { n: "02", title: "Strategize", body: "Pick hero SKUs, price points, channels and a budget that protects profit.", tools: ["Meta", "Google"] },
  { n: "03", title: "Launch", body: "Store, payments, shipping, pixel and conversion tracking wired up.", tools: ["Shopify", "Razorpay", "Shiprocket"] },
  { n: "04", title: "Test & optimise", body: "Creative lab, landing-page CRO and COD controls, every single week.", tools: ["Instagram", "YouTube"] },
  { n: "05", title: "Scale & retain", body: "Scale winners, track SKU-level profit, bring buyers back on WhatsApp.", tools: ["WhatsApp", "CRM"] },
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
