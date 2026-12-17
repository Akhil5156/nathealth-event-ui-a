import type { MetadataRoute } from "next";
import { SITE } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE}/` }, ...["/about", "/speakers", "/event", "/news", "/contact"].map((p) => ({ url: `${SITE}/v7${p}` }))];
}
