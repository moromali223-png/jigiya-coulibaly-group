import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { i18nConfig, isValidLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getCachedSiteSettings } from "@/lib/cached-public-data";
import { SiteHeader } from "@/layouts/SiteHeader";
import { SiteFooter } from "@/layouts/SiteFooter";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { publicEnv } from "@/lib/env";

export function generateStaticParams() {
  return i18nConfig.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = await getDictionary(locale);
  const settings = await getCachedSiteSettings();

  return {
    title: {
      default: `${settings.companyName} — ${
        locale === "fr" ? settings.sloganFr : settings.sloganEn
      }`,
      template: `%s | ${settings.companyName}`,
    },
    description: dict.metadata.description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        fr: "/fr",
        en: "/en",
      },
    },
    openGraph: {
      locale: locale === "fr" ? "fr_FR" : "en_US",
      type: "website",
      siteName: settings.companyName,
      title: `${settings.companyName} — ${
        locale === "fr" ? settings.sloganFr : settings.sloganEn
      }`,
      description: dict.metadata.description,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const typedLocale = locale as Locale;
  const [dict, settings] = await Promise.all([
    getDictionary(typedLocale),
    getCachedSiteSettings(),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings.companyName,
    description: dict.metadata.description,
    url: publicEnv.NEXT_PUBLIC_SITE_URL,
    email: settings.email,
    telephone: settings.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bamako",
      addressCountry: "ML",
    },
  };

  return (
    <div lang={typedLocale} className="min-h-screen flex flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Suspense fallback={<div className="h-28 bg-white border-b border-slate-200" />}>
        <SiteHeader locale={typedLocale} dict={dict} settings={settings} />
      </Suspense>
      <main className="flex-1 pt-[112px]">{children}</main>
      <SiteFooter locale={typedLocale} dict={dict} settings={settings} />
      <WhatsAppFloat
        whatsapp={settings.whatsapp}
        label={dict.common.whatsappBtn}
      />
    </div>
  );
}
