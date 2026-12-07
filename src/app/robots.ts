import { defaultMetadata } from "@/components/metadata";
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/private/", "/admin/"],
    },
    sitemap: `${defaultMetadata.baseUrl}/sitemap.xml`,
  };
}
