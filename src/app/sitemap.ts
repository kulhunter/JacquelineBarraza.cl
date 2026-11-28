import type { MetadataRoute } from "next";
import { SERVICES, SITE_CONFIG } from "@/lib/site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.domain;
  const now = new Date();

  const staticRoutes = [
    "",
    "/micropigmentacion-providencia",
    "/micropigmentacion-santiago",
    "/micropigmentacion-antofagasta",
    "/premios",
    "/certificaciones",
    "/jb-academy",
    "/agendar",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.9,
  }));

  const serviceRoutes = SERVICES.map((srv) => ({
    url: `${base}/servicios/${srv.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: srv.isSecondary ? 0.6 : 0.85,
  }));

  return [...staticRoutes, ...serviceRoutes];
}
