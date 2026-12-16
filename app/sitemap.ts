import type { MetadataRoute } from "next";
import { SITE } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/speakers", "/event", "/news", "/contact"].map((p) => ({ url: `${SITE}${p || "/"}` }));
}
