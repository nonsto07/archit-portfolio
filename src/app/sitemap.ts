import type { MetadataRoute } from "next";

export const dynamic = "force-static";

function siteOrigin() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const vercel = process.env.VERCEL_URL?.trim();
  return configured || (vercel ? `https://${vercel}` : "https://archit-singh-portfolio.framedpaint.chatgpt.site");
}

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteOrigin();
  return [{
    url: base,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 1,
  }];
}
