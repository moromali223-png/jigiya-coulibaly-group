import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Handshake,
  Mail,
  MapPin,
  MessageCircle,
  PackageCheck,
  Phone,
  Wrench,
} from "lucide-react";
import { isValidLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getActivityDetailPath, getLocalizedPath } from "@/i18n/routes";
import {
  getCachedActivities,
  getCachedSiteSettings,
} from "@/lib/cached-public-data";
import { DomainIcon } from "@/components/DomainIcon";
import { FadeIn } from "@/components/MotionPrimitives";
import { ContactSection } from "@/sections/ContactSection";
import { HomeHeroShowcase } from "@/sections/HomeHeroShowcase";

export const instant = false;

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const typedLocale = locale as Locale;

  const [dict, settings, activities] = await Promise.all([
    getDictionary(typedLocale),
    getCachedSiteSettings(),
    getCachedActivities(),
  ]);

  const cleanWa = settings.whatsapp.replace(/[^\d]/g, "");
  const whatsappUrl = cleanWa
    ? `https://wa.me/${cleanWa}`
    : getLocalizedPath(typedLocale, "contact");

  const bentoSpans = [
    "lg:col-span-7 bg-white",
    "lg:col-span-5 bg-[#0a1424] text-white",
    "lg:col-span-5 bg-[#132238] text-white",
    "lg:col-span-7 bg-white",
  ];

  return (
    <div className="flex flex-col">
      {/* 1. ASYMMETRIC BENTO HERO */}
      <section className="relative overflow-hidden bg-[#0a1424] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,162,66,0.18),transparent_58%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_75%,rgba(10,20,36,0.95))]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <FadeIn
              direction="left"
              trigger="mount"
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#d4a242]/35 bg-[#132238]/90 px-4 py-1.5 text-[11px] font-bold tracking-[0.16em] uppercase text-[#e8c67a]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#d4a242]" />
                <span>{dict.home.badge}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold tracking-tight leading-[1.12] text-white">
                {typedLocale === "fr"
                  ? settings.heroTitleFr
                  : settings.heroTitleEn}
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                {typedLocale === "fr"
                  ? settings.heroSubtitleFr
                  : settings.heroSubtitleEn}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href={getLocalizedPath(typedLocale, "activities")}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#d4a242] hover:bg-[#c39234] px-6 py-3.5 text-sm font-bold text-[#0a1424] shadow-lg transition-all hover:-translate-y-0.5"
                >
                  <span>{dict.common.discoverActivities}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>

                <Link
                  href={getLocalizedPath(typedLocale, "contact")}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-400/35 bg-white/5 hover:bg-white/10 px-6 py-3.5 text-sm font-semibold text-slate-100 transition-colors"
                >
                  <span>{dict.common.contactUs}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </FadeIn>

            {/* Animated domain showcase */}
            <FadeIn
              direction="right"
              trigger="mount"
              className="lg:col-span-6"
            >
              <HomeHeroShowcase activities={activities} locale={typedLocale} />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL GROUP PRESENTATION */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <div className="lg:col-span-5 space-y-4">
                <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#b58932]">
                  {dict.home.editorialTag}
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0a1424] leading-tight">
                  {dict.home.editorialTitle}
                </h2>
                <div className="h-1 w-16 bg-[#d4a242] rounded-full" />
                <p className="text-sm italic font-medium text-slate-500 pt-1">
                  « {typedLocale === "fr" ? settings.signatureFr : settings.signatureEn} »
                </p>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                  {typedLocale === "fr"
                    ? settings.aboutIntroFr
                    : settings.aboutIntroEn}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="rounded-xl border border-slate-200 bg-[#f7f8fa] p-4 space-y-1.5">
                    <PackageCheck className="h-5 w-5 text-[#d4a242]" />
                    <h3 className="text-sm font-bold text-[#0a1424]">
                      {dict.home.modes.direct_supply.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {dict.home.modes.direct_supply.desc}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-[#f7f8fa] p-4 space-y-1.5">
                    <Wrench className="h-5 w-5 text-[#d4a242]" />
                    <h3 className="text-sm font-bold text-[#0a1424]">
                      {dict.home.modes.direct_service.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {dict.home.modes.direct_service.desc}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-[#f7f8fa] p-4 space-y-1.5">
                    <Handshake className="h-5 w-5 text-[#d4a242]" />
                    <h3 className="text-sm font-bold text-[#0a1424]">
                      {dict.home.modes.partner_service.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {dict.home.modes.partner_service.desc}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 3. ASYMMETRIC 4-DOMAIN SHOWCASE */}
      <section className="py-16 sm:py-24 bg-[#f7f8fa] border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#b58932]">
                {typedLocale === "fr" ? settings.sloganFr : settings.sloganEn}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a1424]">
                {dict.home.domainsTitle}
              </h2>
              <p className="text-slate-600">{dict.home.domainsSubtitle}</p>
            </div>
            <Link
              href={getLocalizedPath(typedLocale, "activities")}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0a1424] hover:text-[#b58932] shrink-0"
            >
              <span>{dict.common.learnMore}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {activities.slice(0, 4).map((act, idx) => {
              const title = typedLocale === "fr" ? act.titleFr : act.titleEn;
              const summary = typedLocale === "fr" ? act.summaryFr : act.summaryEn;

              return (
                <FadeIn
                  key={act.id}
                  delay={idx * 0.1}
                  className="group relative flex flex-col h-full bg-white rounded-2xl border border-slate-200 p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <span className="text-6xl font-black text-[#0a1424]">0{idx + 1}</span>
                  </div>

                  <div className="relative z-10 flex flex-col h-full">
                    <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-[#f7f8fa] text-[#d4a242] group-hover:bg-[#0a1424] group-hover:text-white transition-colors duration-300">
                      <DomainIcon name={act.icon} className="h-7 w-7" />
                    </div>

                    <h3 className="text-xl font-extrabold text-[#0a1424] mb-3 leading-tight">
                      {title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-grow">
                      {summary}
                    </p>

                    <div className="pt-6 border-t border-slate-100 mt-auto">
                      <Link
                        href={getActivityDetailPath(typedLocale, act.slug)}
                        className="inline-flex items-center gap-2 text-sm font-bold text-[#b58932] group-hover:text-[#0a1424] transition-colors"
                      >
                        <span>{dict.common.learnMore}</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US (5 PILLARS) */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a1424]">
              {dict.home.whyUsTitle}
            </h2>
            <p className="text-slate-600">{dict.home.audiencesSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {dict.home.whyUs5.map((item, idx) => (
              <FadeIn
                key={item.num}
                delay={idx * 0.05}
                direction="up"
                className="rounded-2xl border border-slate-200 bg-[#f7f8fa] p-6 space-y-3 hover:border-[#d4a242]/60 transition-colors"
              >
                <span className="inline-block font-mono text-xs font-extrabold text-[#b58932]">
                  {item.num}
                </span>
                <h3 className="font-bold text-[#0a1424] text-base leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 5-STEP PROCESS TIMELINE */}
      <section className="py-16 sm:py-24 bg-[#0a1424] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#d4a242]">
              {dict.home.methodBadge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              {dict.home.process5Title}
            </h2>
            <p className="text-slate-300">{dict.home.process5Subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
            {dict.home.process5.map((step, idx) => (
              <FadeIn
                key={step.num}
                delay={idx * 0.06}
                direction="up"
                className="relative rounded-2xl border border-white/10 bg-[#132238] p-5 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#d4a242] text-xs font-extrabold text-[#0a1424]">
                    {step.num}
                  </span>
                  {idx < 4 && (
                    <ArrowRight className="hidden md:block h-4 w-4 text-[#d4a242]/60" />
                  )}
                </div>
                <h3 className="font-bold text-white text-sm sm:text-base">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {step.desc}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CONVERSION SECTION (CONTACT & FORM) */}
      <ContactSection
        locale={typedLocale}
        dict={dict}
        settings={settings}
        activities={activities}
      />
    </div>
  );
}
