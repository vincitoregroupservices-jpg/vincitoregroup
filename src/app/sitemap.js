import projectData from "@/data/projectData";
import { propertySearches } from "@/data/propertySearches";
import { SITE_URL } from "@/lib/seo";

export default function sitemap() {
  return [
    "",
    "/projects",
    ...projectData.map(({ slug }) => `/project/${slug}`),
    ...propertySearches.map(({ slug }) => `/property/${slug}`),
    "/about",
    "/territory",
    "/invest",
    "/contact",
  ].map((path) => ({ url: SITE_URL + path }));
}
