import type { MetadataRoute } from "next";

// ⚠️ TODO : remplace par ton domaine final après déploiement
const SITE_URL = "https://ordre-des-ducs.fr";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/a-propos",
    "/histoire",
    "/evenements",
    "/galerie",
    "/rejoindre",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.7,
  }));
}
