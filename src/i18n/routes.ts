import type { Locale } from "./config";

export type PageKey =
  | "home"
  | "about"
  | "activities"
  | "services"
  | "projects"
  | "locate"
  | "clients"
  | "contact"
  | "submitNeed"
  | "legal";

const ROUTE_MAP: Record<PageKey, Record<Locale, string>> = {
  home: { fr: "/fr", en: "/en" },
  about: { fr: "/fr/a-propos", en: "/en/about" },
  activities: { fr: "/fr/activites", en: "/en/activities" },
  services: { fr: "/fr/services", en: "/en/services" },
  projects: { fr: "/fr/projets", en: "/en/projects" },
  locate: { fr: "/fr/localiser", en: "/en/locate" },
  clients: { fr: "/fr/clients-partenaires", en: "/en/clients-partners" },
  contact: { fr: "/fr/contact", en: "/en/contact" },
  submitNeed: { fr: "/fr/soumettre-un-besoin", en: "/en/submit-need" },
  legal: { fr: "/fr/mentions-legales", en: "/en/legal" },
};

export function getLocalizedPath(locale: Locale, page: PageKey): string {
  return ROUTE_MAP[page][locale];
}

export function getActivityDetailPath(locale: Locale, slug: string): string {
  return locale === "fr" ? `/fr/activites/${slug}` : `/en/activities/${slug}`;
}

export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const clean = pathname.replace(/\/+$/, "") || "/fr";
  for (const page of Object.keys(ROUTE_MAP) as PageKey[]) {
    if (ROUTE_MAP[page].fr === clean || ROUTE_MAP[page].en === clean) {
      return ROUTE_MAP[page][targetLocale];
    }
  }
  if (clean.startsWith("/fr/activites/")) {
    const slug = clean.replace("/fr/activites/", "");
    return targetLocale === "en" ? `/en/activities/${slug}` : clean;
  }
  if (clean.startsWith("/en/activities/")) {
    const slug = clean.replace("/en/activities/", "");
    return targetLocale === "fr" ? `/fr/activites/${slug}` : clean;
  }
  if (clean.startsWith("/fr")) {
    return clean.replace(/^\/fr/, `/${targetLocale}`);
  }
  if (clean.startsWith("/en")) {
    return clean.replace(/^\/en/, `/${targetLocale}`);
  }
  return `/${targetLocale}`;
}
