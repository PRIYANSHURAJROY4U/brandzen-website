import type { NextConfig } from "next";

// Static export: deploys to any static host (GitHub Pages, Vercel, Netlify).
// BASE_PATH is set by the GitHub Pages workflow while the site lives at
// <user>.github.io/brandzen-website. Once a custom domain is connected,
// clear BASE_PATH in .github/workflows/deploy.yml.
const basePath = process.env.BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: { unoptimized: true },
};
export default nextConfig;
