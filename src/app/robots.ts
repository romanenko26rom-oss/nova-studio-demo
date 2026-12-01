import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
export const dynamic = "force-static";
export default function robots(): MetadataRoute.Robots {
  return process.env.INDEX_SITE === "true"
    ? {
        rules: {
          userAgent: "*",
          allow: "/",
          disallow: ["/admin", "/start-project/confirmation"],
        },
        sitemap: new URL("/sitemap.xml", siteUrl).href,
      }
    : { rules: { userAgent: "*", disallow: "/" } };
}
