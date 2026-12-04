import Link from "next/link";
import { CheckCircle2, Info, Package } from "lucide-react";
import type { Activity, Dictionary, Locale, ProductCategory } from "@/types";
import { getActivityDetailPath, getLocalizedPath } from "@/i18n/routes";
import { DomainIcon } from "@/components/DomainIcon";
import { FadeIn } from "@/components/MotionPrimitives";
import { getActivityImageUrl } from "@/lib/activity-images";

interface ActivitiesPageContentProps {
  locale: Locale;
  dict: Dictionary;
  activities: Activity[];
  productCategories: ProductCategory[];
}

export function ActivitiesPageContent({
  locale,
  dict,
  activities,
  productCategories,
}: ActivitiesPageContentProps) {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#0a1424] text-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            {dict.activities.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-200 max-w-3xl">
            {dict.activities.subtitle}
          </p>
        </div>
      </section>

      {/* Off-catalog note */}
      <section className="bg-amber-50/70 border-b border-amber-200/70 py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-start sm:items-center gap-3 text-sm text-amber-950">
          <Info className="h-5 w-5 text-[#b59449] shrink-0 mt-0.5 sm:mt-0" />
          <p>{dict.activities.offCatalogNote}</p>
        </div>
      </section>

      {/* 4 Domains Detailed - Expert Layout */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-24">
          {activities.map((act, idx) => {
            const title = locale === "fr" ? act.titleFr : act.titleEn;
            const description = locale === "fr" ? act.descriptionFr : act.descriptionEn;
            const products = locale === "fr" ? act.productsFr : act.productsEn;
            const services = locale === "fr" ? act.servicesFr : act.servicesEn;
            const intervention = locale === "fr" ? act.interventionFr : act.interventionEn;
            const relatedProductCategories = productCategories.filter(
              (category) => category.activitySlug === act.slug
            );

            return (
              <article
                key={act.id}
                id={act.slug}
                className="group scroll-mt-24"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                  {/* Left Column: Visual & Label */}
                  <div className="lg:col-span-5 space-y-6">
                    <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                      <img
                        src={getActivityImageUrl(act)}
                        alt={title}
                        className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a1424]/60 to-transparent" />
                      <div className="absolute bottom-8 left-8">
                        <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-2xl">
                          <DomainIcon name={act.icon} className="h-6 w-6 text-[#d4a242]" />
                          <span className="text-white font-bold tracking-widest uppercase text-xs">Pôle 0{idx + 1}</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 rounded-2xl bg-[#f7f8fa] border border-slate-100">
                      <h4 className="text-[10px] font-black text-[#b58932] uppercase tracking-[0.2em] mb-3">Cadre de Service</h4>
                      <p className="text-sm text-slate-600 leading-relaxed font-medium">
                        {intervention}
                      </p>
                    </div>
                  </div>

                  {/* Right Column: Content & Expertise */}
                  <div className="lg:col-span-7 pt-4 space-y-10">
                    <div className="space-y-4">
                      <h2 className="text-4xl font-black text-[#0a1424] tracking-tight leading-none">
                        {title}
                      </h2>
                      <div className="h-1.5 w-20 bg-[#d4a242] rounded-full" />
                      <p className="text-lg text-slate-600 leading-relaxed max-w-2xl pt-2">
                        {description}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <div className="space-y-4">
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-1 bg-[#0a1424]" />
                          <h3 className="text-xs font-black uppercase tracking-widest text-[#0a1424]">
                            {dict.activities.productsConcerned}
                          </h3>
                        </div>
                        <ul className="space-y-3">
                          {products.map((item) => (
                            <li key={item} className="flex items-center gap-3 text-sm text-slate-700 font-medium">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#d4a242]" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-1 bg-[#d4a242]" />
                          <h3 className="text-xs font-black uppercase tracking-widest text-[#0a1424]">
                            {dict.activities.servicesProposed}
                          </h3>
                        </div>
                        <ul className="space-y-3">
                          {services.map((srv) => (
                            <li key={srv} className="flex items-center gap-3 text-sm text-slate-700 font-medium">
                              <CheckCircle2 className="h-4 w-4 text-[#0a1424]" />
                              {srv}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-8 flex flex-wrap gap-4">
                      <Link
                        href={getActivityDetailPath(locale, act.slug)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#0a1424] text-white px-8 py-4 text-sm font-bold hover:bg-[#d4a242] hover:text-[#0a1424] transition-all"
                      >
                        Consulter les détails
                      </Link>
                      <Link
                        href={`${getLocalizedPath(locale, "submitNeed")}?domain=${act.slug}`}
                        className="inline-flex items-center gap-2 rounded-full border-2 border-slate-200 px-8 py-4 text-sm font-bold text-[#0a1424] hover:border-[#d4a242] transition-all"
                      >
                        Demander un devis expert
                      </Link>
                    </div>
                  </div>
                </div>
                {relatedProductCategories.length > 0 && (
                  <section className="mt-10 border-t border-slate-200 pt-8">
                    <div className="mb-5 flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f7f3e9] text-[#a87c28]">
                        <Package className="h-4 w-4" />
                      </span>
                      <h3 className="text-sm font-extrabold text-[#0a1424]">
                        {dict.activities.catalogShowcaseTitle}
                      </h3>
                    </div>

                    <div
                      className={
                        relatedProductCategories.length === 1
                          ? "grid max-w-2xl grid-cols-1 gap-4"
                          : "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
                      }
                    >
                      {relatedProductCategories.map((category, categoryIndex) => {
                        const categoryName =
                          locale === "fr" ? category.nameFr : category.nameEn;
                        const categoryDescription =
                          locale === "fr"
                            ? category.descriptionFr
                            : category.descriptionEn;
                        const examples =
                          locale === "fr"
                            ? category.examplesFr
                            : category.examplesEn;

                        return (
                          <FadeIn
                            key={category.id}
                            delay={categoryIndex * 0.07}
                            className="h-full"
                          >
                            <article className="h-full overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-[#d4a242]/60">
                              {category.imageUrl ? (
                                <img
                                  src={category.imageUrl}
                                  alt={categoryName}
                                  className="h-32 w-full object-cover"
                                />
                              ) : (
                                <div className="flex h-20 items-center gap-3 border-b border-slate-100 bg-[#f8f9fb] px-5">
                                  <span className="font-mono text-xs font-bold text-[#b58932]">
                                    {String(categoryIndex + 1).padStart(2, "0")}
                                  </span>
                                  <span className="h-px flex-1 bg-slate-200" />
                                  <Package className="h-4 w-4 text-slate-400" />
                                </div>
                              )}
                              <div className="space-y-3 p-5">
                                <h4 className="font-bold leading-snug text-[#0a1424]">
                                  {categoryName}
                                </h4>
                                {categoryDescription && (
                                  <p className="text-sm leading-relaxed text-slate-600">
                                    {categoryDescription}
                                  </p>
                                )}
                                {examples.length > 0 && (
                                  <ul className="space-y-2 border-t border-slate-100 pt-3">
                                    {examples.map((example) => (
                                      <li
                                        key={example}
                                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-500"
                                      >
                                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4a242]" />
                                        <span>{example}</span>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            </article>
                          </FadeIn>
                        );
                      })}
                    </div>
                  </section>
                )}
                {idx < activities.length - 1 && (
                  <div className="mt-24 h-px bg-slate-100" />
                )}
              </article>
            );
          })}
        </div>
      </section>

    </div>
  );
}
