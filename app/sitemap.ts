import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const pages = ["", "sellandgrow/", "social-media/", "ai-reels/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({ url: `https://brandzen.in/${p}`, changeFrequency: "monthly", priority: p ? 0.8 : 1 }));
}
