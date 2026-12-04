import { notFound } from "next/navigation";
import { isValidLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { ProjectsPageContent } from "@/sections/ProjectsPageContent";

export const instant = false;

export default async function ProjectsFrPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const typedLocale = locale as Locale;
  const dict = await getDictionary(typedLocale);
  return <ProjectsPageContent locale={typedLocale} dict={dict} />;
}
