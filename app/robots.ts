import type { MetadataRoute } from "next";
import { SITE } from "./site";

// Earlier design versions stay reachable for the team but out of search results.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/v1", "/v2", "/v3", "/v4", "/v5", "/v6", "/vnext", "/nathealth-speaks"] }, sitemap: `${SITE}/sitemap.xml` };
}
