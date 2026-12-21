import type { MetadataRoute } from "next";
import { getProjectSlugs } from "@/content/registry";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hemanth-polineni.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", ...getProjectSlugs().map((s) => `/work/${s}`)];
  return routes.map((route) => ({
    url: `${base}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
