import { notFound } from "next/navigation";
import { isValidLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import {
  getCachedActivities,
  getCachedProductCategories,
} from "@/lib/cached-public-data";
import { ActivitiesPageContent } from "@/sections/ActivitiesPageContent";

export const instant = false;

export default async function ActivitiesFrPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const typedLocale = locale as Locale;

  const [dict, activities, productCategories] = await Promise.all([
    getDictionary(typedLocale),
    getCachedActivities(),
    getCachedProductCategories(),
  ]);

  return (
    <ActivitiesPageContent
      locale={typedLocale}
      dict={dict}
      activities={activities}
      productCategories={productCategories}
    />
  );
}
