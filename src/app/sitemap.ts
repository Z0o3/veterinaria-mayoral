import type { MetadataRoute } from "next";
import { site } from "@/data/site-content";

// Agrega aquí las páginas internas futuras (p. ej. "/rayos-x", "/estetica-canina").
const routes = [""];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
