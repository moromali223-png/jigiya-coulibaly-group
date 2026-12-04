import { notFound } from "next/navigation";
import { isValidLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import {
  getCachedActivities,
  getCachedServices,
} from "@/lib/cached-public-data";
import { ActivityDetailContent } from "@/sections/ActivityDetailContent";

export async function generateStaticParams() {
  const activities = await getCachedActivities();
  const locales = ["fr", "en"] as const;
  return locales.flatMap((locale) =>
    activities.map((a) => ({ locale, slug: a.slug }))
  );
}

export const instant = false;

export default async function ActivityDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();
  const typedLocale = locale as Locale;

  const [dict, activities, services] = await Promise.all([
    getDictionary(typedLocale),
    getCachedActivities(),
    getCachedServices(),
  ]);

  const activity = activities.find((a) => a.slug === slug);
  if (!activity) notFound();

  const relatedServices = services.filter((s) => s.activitySlug === slug);

  return (
    <ActivityDetailContent
      locale={typedLocale}
      dict={dict}
      activity={activity}
      relatedServices={relatedServices}
    />
  );
}
