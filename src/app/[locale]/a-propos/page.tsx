import { notFound } from "next/navigation";
import { isValidLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getCachedSiteSettings } from "@/lib/cached-public-data";
import { AboutPageContent } from "@/sections/AboutPageContent";

export const instant = false;

export default async function AboutFrPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const typedLocale = locale as Locale;
  const [dict, settings] = await Promise.all([
    getDictionary(typedLocale),
    getCachedSiteSettings(),
  ]);
  return <AboutPageContent locale={typedLocale} dict={dict} settings={settings} />;
}
