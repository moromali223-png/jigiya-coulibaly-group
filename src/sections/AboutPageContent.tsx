import Link from "next/link";
import { ArrowRight, Award, Compass, Eye, HeartHandshake, ShieldCheck, Target } from "lucide-react";
import type { Dictionary, Locale, SiteSettings } from "@/types";
import { getLocalizedPath } from "@/i18n/routes";
import { FadeIn } from "@/components/MotionPrimitives";

interface AboutPageContentProps {
  locale: Locale;
  dict: Dictionary;
  settings: SiteSettings;
}

export function AboutPageContent({
  locale,
  dict,
  settings,
}: AboutPageContentProps) {
  const valueIcons = [Award, Compass, ShieldCheck, HeartHandshake, Target, Eye];

  return (
    <div className="bg-white">
      {/* Header Banner */}
      <section className="bg-[#0a1424] text-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#d4b46a]">
              {settings.companyName} —{" "}
              {locale === "fr" ? settings.sloganFr : settings.sloganEn}
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold">
              {dict.about.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              {dict.about.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Identity, Mission, Vision - Executive Layout */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl font-black text-[#0a1424] tracking-tight">
                  {dict.about.identityTitle}
                </h2>
                <div className="h-1.5 w-16 bg-[#d4a242] rounded-full" />
              </div>
              <p className="text-xl text-slate-600 leading-relaxed font-medium italic">
                {locale === "fr"
                  ? settings.aboutIntroFr
                  : settings.aboutIntroEn}
              </p>
              <div className="p-8 rounded-3xl bg-[#0a1424] text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <HeartHandshake className="h-24 w-24" />
                </div>
                <h3 className="text-lg font-bold text-[#d4b46a] mb-4 uppercase tracking-widest">
                  {dict.about.approachTitle}
                </h3>
                <p className="text-slate-200 leading-relaxed relative z-10">
                  {dict.about.approachText}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-8">
              <div className="group p-8 rounded-3xl border border-slate-200 hover:border-[#d4a242] transition-colors bg-white">
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-12 w-12 rounded-2xl bg-slate-50 flex items-center justify-center text-[#d4a242]">
                    <Target className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
                    Notre Mission
                  </span>
                </div>
                <p className="text-lg text-[#0a1424] font-bold leading-snug">
                  {dict.about.missionText}
                </p>
              </div>

              <div className="group p-8 rounded-3xl border border-slate-200 hover:border-[#d4a242] transition-colors bg-white">
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-12 w-12 rounded-2xl bg-slate-50 flex items-center justify-center text-[#d4a242]">
                    <Eye className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
                    Notre Vision
                  </span>
                </div>
                <p className="text-lg text-[#0a1424] font-bold leading-snug">
                  {dict.about.visionText}
                </p>
              </div>
            </div>
          </div>

          {/* 6 Core Values - Premium Grid */}
          <div className="space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-black text-[#0a1424]">
                {dict.about.valuesTitle}
              </h2>
              <p className="text-slate-500 font-medium">Les piliers de notre excellence opérationnelle</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {dict.about.values.map((val, idx) => {
                const Icon = valueIcons[idx % valueIcons.length];
                return (
                  <FadeIn
                    key={val.title}
                    delay={idx * 0.06}
                    className="h-full"
                  >
                    <div className="group relative h-full rounded-3xl border border-slate-100 bg-[#f7f8fa] p-10 transition-all duration-500 hover:bg-white hover:shadow-2xl">
                      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#d4a242] shadow-sm transition-colors group-hover:bg-[#0a1424] group-hover:text-white">
                        <Icon className="h-7 w-7" />
                      </div>
                      <h3 className="mb-4 text-xl font-black tracking-tight text-[#0a1424]">
                        {val.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-600">
                        {val.desc}
                      </p>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>

          <div className="pt-4 flex flex-wrap gap-4">
            <Link
              href={getLocalizedPath(locale, "activities")}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0a1424] text-white px-6 py-3 text-sm font-semibold hover:bg-[#132238] transition-colors"
            >
              <span>{dict.common.discoverActivities}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={getLocalizedPath(locale, "contact")}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold text-[#0a1424] hover:bg-slate-50 transition-colors"
            >
              <span>{dict.common.contactUs}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
