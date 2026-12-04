import { notFound } from "next/navigation";
import { isValidLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getCachedSiteSettings } from "@/lib/cached-public-data";
import { LegalPageContent } from "@/sections/LegalPageContent";

export default async function LegalFrPage({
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
  return (
    <LegalPageContent locale={typedLocale} dict={dict} settings={settings} />
  );
}
