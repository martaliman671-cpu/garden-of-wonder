import { MetadataRoute } from "next";
import { siteMetadata } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${siteMetadata.baseUrl}/sitemap.xml`,
  };
}
