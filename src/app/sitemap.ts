import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site";
import { treatments } from "@/content/treatments";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/treatments", ...treatments.map((t) => `/treatments/${t.slug}`), "/about", "/gallery", "/contact"].map((path) => ({ url: `${siteUrl}${path}` }));
}
