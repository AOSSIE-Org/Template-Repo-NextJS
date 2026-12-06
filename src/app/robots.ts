import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/config/site-url";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/_vercel/" },
      {
        userAgent: ["GPTBot", "ClaudeBot", "anthropic-ai", "PerplexityBot", "CCBot", "Google-Extended"],
        allow: "/",
      },
    ],
    sitemap: siteUrl ? `${siteUrl}/sitemap.xml` : undefined,
  };
}
