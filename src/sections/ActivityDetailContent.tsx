import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { Activity, Dictionary, Locale, ServiceItem } from "@/types";
import { getLocalizedPath } from "@/i18n/routes";
import { DomainIcon } from "@/components/DomainIcon";
import { getActivityImageUrl } from "@/lib/activity-images";

interface ActivityDetailContentProps {
  locale: Locale;
  dict: Dictionary;
  activity: Activity;
  relatedServices: ServiceItem[];
}

export function ActivityDetailContent({
  locale,
  dict,
  activity,
  relatedServices,
}: ActivityDetailContentProps) {
  const title = locale === "fr" ? activity.titleFr : activity.titleEn;
  const summary = locale === "fr" ? activity.summaryFr : activity.summaryEn;
  const description =
    locale === "fr" ? activity.descriptionFr : activity.descriptionEn;
  const products = locale === "fr" ? activity.productsFr : activity.productsEn;
  const services = locale === "fr" ? activity.servicesFr : activity.servicesEn;
  const intervention =
    locale === "fr" ? activity.interventionFr : activity.interventionEn;

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#0a1424] text-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <Link
            href={getLocalizedPath(locale, "activities")}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e8c67a] hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{dict.activities.title}</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d4a242]/40 bg-[#132238] px-3.5 py-1.5 text-xs font-bold text-[#e8c67a]">
                <DomainIcon name={activity.icon} className="h-4 w-4" />
                <span>{title}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold">{title}</h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                {summary}
              </p>
            </div>
            <div className="lg:col-span-4">
              <div className="rounded-2xl overflow-hidden border border-white/20">
                <img
                  src={getActivityImageUrl(activity)}
                  alt={title}
                  className="w-full h-48 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Detail */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-8">
              <div className="space-y-3">
                <h2 className="text-2xl font-extrabold text-[#0a1424]">
                  {dict.about.identityTitle}
                </h2>
                <p className="text-slate-700 leading-relaxed">{description}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="rounded-2xl border border-slate-200 bg-[#f7f8fa] p-6 space-y-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#0a1424]">
                    {dict.activities.productsConcerned}
                  </h3>
                  <ul className="space-y-2">
                    {products.map((p) => (
                      <li
                        key={p}
                        className="flex items-start gap-2 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#d4a242] shrink-0 mt-0.5" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-[#f7f8fa] p-6 space-y-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#0a1424]">
                    {dict.activities.servicesProposed}
                  </h3>
                  <ul className="space-y-2">
                    {services.map((s) => (
                      <li
                        key={s}
                        className="flex items-start gap-2 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#0a1424] shrink-0 mt-0.5" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-5">
              <div className="rounded-2xl bg-[#0a1424] text-white p-6 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#d4a242]">
                  {dict.activities.interventionTerms}
                </p>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {intervention}
                </p>
                <Link
                  href={`${getLocalizedPath(locale, "submitNeed")}?domain=${activity.slug}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#d4a242] hover:bg-[#c39234] px-4 py-3 text-sm font-bold text-[#0a1424] transition-colors mt-2"
                >
                  <span>{dict.common.submitNeedBtn}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {relatedServices.length > 0 && (
            <div className="pt-6 border-t border-slate-200 space-y-6">
              <h2 className="text-2xl font-extrabold text-[#0a1424]">
                {dict.services.title}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedServices.map((srv) => (
                  <div
                    key={srv.id}
                    className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2.5"
                  >
                    <span className="inline-block rounded-full bg-[#f7f8fa] border border-slate-200 px-3 py-0.5 text-xs font-bold text-[#0a1424]">
                      {dict.services.modeBadges[srv.interventionMode]}
                    </span>
                    <h3 className="font-bold text-[#0a1424]">
                      {locale === "fr" ? srv.titleFr : srv.titleEn}
                    </h3>
                    <p className="text-sm text-slate-600">
                      {locale === "fr" ? srv.descriptionFr : srv.descriptionEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
