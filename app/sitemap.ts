import type { MetadataRoute } from "next";
import { caseStudySlugs } from "@/lib/projects";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/about", "/services", "/contact", "/privacy", ...caseStudySlugs().map((s) => `/work/${s}`)];
  return pages.map((p) => ({ url: `${SITE.url}${p}`, lastModified: new Date() }));
}
