import type { MetadataRoute } from "next";

// ⚠️ TODO : remplace par ton domaine final après déploiement
const SITE_URL = "https://ordre-des-ducs.fr";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
