import type { MetadataRoute } from "next";
import { publicEnv } from "@/lib/env";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = publicEnv.NEXT_PUBLIC_SITE_URL.replace(/\/+$/, "");
  const paths = [
    "/fr",
    "/fr/a-propos",
    "/fr/activites",
    "/fr/activites/fournitures-commerce",
    "/fr/activites/technologie-numerique",
    "/fr/activites/logistique-services",
    "/fr/activites/projets-solutions",
    "/fr/services",
    "/fr/projets",
    "/fr/localiser",
    "/fr/clients-partenaires",
    "/fr/contact",
    "/fr/soumettre-un-besoin",
    "/fr/mentions-legales",
    "/en",
    "/en/about",
    "/en/activities",
    "/en/activities/fournitures-commerce",
    "/en/activities/technologie-numerique",
    "/en/activities/logistique-services",
    "/en/activities/projets-solutions",
    "/en/services",
    "/en/projects",
    "/en/locate",
    "/en/clients-partners",
    "/en/contact",
    "/en/submit-need",
    "/en/legal",
  ];

  return paths.map((p) => ({
    url: `${base}${p}`,
    changeFrequency: "weekly",
    priority: p === "/fr" || p === "/en" ? 1.0 : 0.8,
  }));
}
