"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, PackageCheck, Wrench, Handshake } from "lucide-react";
import type { Dictionary, Locale, ServiceCategoryKey, ServiceItem } from "@/types";
import { getLocalizedPath } from "@/i18n/routes";
import { cn } from "@/lib/utils";
import { FadeIn } from "@/components/MotionPrimitives";

interface ServicesExplorerProps {
  locale: Locale;
  dict: Dictionary;
  services: ServiceItem[];
}

const CATEGORY_ORDER: ServiceCategoryKey[] = [
  "supply_procurement",
  "specific_sourcing",
  "it_hardware",
  "installation_maintenance",
  "delivery_distribution",
  "service_coordination",
  "specialized_providers",
  "project_support",
];

const CATEGORY_IMAGES: Record<ServiceCategoryKey, string> = {
  supply_procurement: "/images/services/office-supplies.jpg",
  specific_sourcing: "/images/services/product-sourcing.jpg",
  it_hardware: "/images/services/it-equipment.jpg",
  installation_maintenance: "/images/services/it-maintenance.jpg",
  delivery_distribution: "/images/services/delivery-distribution.jpg",
  service_coordination: "/images/services/service-coordination.jpg",
  specialized_providers: "/images/services/specialized-providers.jpg",
  project_support: "/images/services/project-support.jpg",
};

export function ServicesExplorer({
  locale,
  dict,
  services,
}: ServicesExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filtered =
    selectedCategory === "all"
      ? services
      : services.filter((s) => s.categoryKey === selectedCategory);

  return (
    <div className="space-y-16">
      {/* 3. CATEGORY NAVIGATION */}
      <div className="flex flex-col items-center space-y-8">
        <nav
          aria-label={locale === "fr" ? "Filtrer les services" : "Filter services"}
          className="flex max-w-full flex-nowrap justify-start gap-2 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm sm:flex-wrap sm:justify-center"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            aria-pressed={selectedCategory === "all"}
            className={cn(
              "shrink-0 whitespace-nowrap rounded-xl px-4 py-3 text-[11px] font-black uppercase tracking-wider transition-all sm:px-5 sm:tracking-widest",
              selectedCategory === "all"
                ? "bg-[#0a1424] text-white shadow-lg"
                : "text-slate-500 hover:text-[#0a1424] hover:bg-slate-50"
            )}
          >
            {dict.services.allCategories}
          </button>
          {CATEGORY_ORDER.map((catKey) => (
            <button
              key={catKey}
              type="button"
              onClick={() => setSelectedCategory(catKey)}
              aria-pressed={selectedCategory === catKey}
              className={cn(
                "shrink-0 whitespace-nowrap rounded-xl px-4 py-3 text-[11px] font-black uppercase tracking-wider transition-all sm:px-5 sm:tracking-widest",
                selectedCategory === catKey
                  ? "bg-[#0a1424] text-white shadow-lg"
                  : "text-slate-500 hover:text-[#0a1424] hover:bg-slate-50"
              )}
            >
              {dict.services.categories[catKey]}
            </button>
          ))}
        </nav>
      </div>

      {/* 4. SERVICE CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((srv, index) => {
          const title = locale === "fr" ? srv.titleFr : srv.titleEn;
          const desc = locale === "fr" ? srv.descriptionFr : srv.descriptionEn;
          const items = locale === "fr" ? srv.itemsConcernedFr : srv.itemsConcernedEn;
          const modeBadge = dict.services.modeBadges[srv.interventionMode];

          const ModeIcon =
            srv.interventionMode === "direct_supply" ? PackageCheck :
            srv.interventionMode === "direct_service" ? Wrench : Handshake;
          const imageSrc = srv.imageUrl || CATEGORY_IMAGES[srv.categoryKey];

          return (
            <FadeIn
              key={srv.id}
              delay={index * 0.07}
              className="h-full"
            >
            <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-slate-100 bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-200">
              <div className="relative h-56 overflow-hidden bg-slate-100">
                <Image
                  src={imageSrc}
                  alt={title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  unoptimized={Boolean(srv.imageUrl)}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1424]/75 via-[#0a1424]/10 to-transparent" />
                <div className="absolute top-6 left-6 z-10">
                   <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/90 backdrop-blur text-[10px] font-black text-[#0a1424] border border-white/20">
                     {srv.sortOrder.toString().padStart(2, "0")}
                   </span>
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                   <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur text-[9px] font-black uppercase tracking-[0.15em] text-[#0a1424] shadow-sm">
                      <ModeIcon className="h-3.5 w-3.5 text-[#a87c28]" />
                      <span>{modeBadge}</span>
                   </div>
                </div>
              </div>

              <div className="p-8 flex-1 flex flex-col">
                <div className="space-y-4 mb-8">
                  <h3 className="text-xl font-black text-[#0a1424] leading-tight group-hover:text-[#d4a242] transition-colors">
                    {title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed line-clamp-3 font-medium">
                    {desc}
                  </p>
                </div>

                {items.length > 0 && (
                  <div className="mt-auto space-y-4">
                    <div className="h-px bg-slate-100 w-full" />
                    <div className="flex flex-wrap gap-2">
                      {items.slice(0, 4).map((item) => (
                        <span key={item} className="text-[10px] font-bold px-3 py-1 bg-slate-50 text-slate-400 rounded-lg uppercase tracking-wider">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-8 pt-8 border-t border-slate-50 flex flex-col gap-3">
                  <Link
                    href={`${getLocalizedPath(locale, "services")}/${srv.activitySlug}`}
                    className="w-full inline-flex items-center justify-between px-6 py-4 rounded-xl bg-[#0a1424] text-white text-[11px] font-black uppercase tracking-widest hover:bg-[#d4a242] hover:text-[#0a1424] transition-all group/btn"
                  >
                    <span>Découvrir ce service</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                  <Link
                    href={`${getLocalizedPath(locale, "submitNeed")}?service=${encodeURIComponent(title)}`}
                    className="w-full inline-flex items-center justify-center px-6 py-4 rounded-xl border border-slate-200 text-[#0a1424] text-[11px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all"
                  >
                    Soumettre un besoin
                  </Link>
                </div>
              </div>
            </article>
            </FadeIn>
          );
        })}
      </div>
    </div>
  );
}
