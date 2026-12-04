import Link from "next/link";
import {
  ArrowRight,
  Building,
  Building2,
  CheckCircle2,
  Globe,
  Handshake,
  User,
  Users,
} from "lucide-react";
import type { Dictionary, Locale } from "@/types";
import { getLocalizedPath } from "@/i18n/routes";
import { FadeIn } from "@/components/MotionPrimitives";

interface ClientsPageContentProps {
  locale: Locale;
  dict: Dictionary;
}

export function ClientsPageContent({ locale, dict }: ClientsPageContentProps) {
  const icons = [User, Building2, Globe, Users, Building, Handshake];

  return (
    <div className="bg-white">
      <section className="bg-[#0a1424] text-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            {dict.clients.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-200 max-w-3xl">
            {dict.clients.subtitle}
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <h2 className="text-2xl font-extrabold text-[#0a1424]">
            {dict.clients.clientsSectionTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dict.clients.categories.map((cat, idx) => {
              const Icon = icons[idx % icons.length];
              return (
                <FadeIn
                  key={cat.key}
                  delay={idx * 0.06}
                  className="h-full"
                >
                  <div className="flex h-full flex-col justify-between space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                    <div className="space-y-3">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0a1424]/8 text-[#0a1424]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-bold text-[#0a1424]">
                        {cat.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {cat.desc}
                      </p>
                      <div className="pt-2 space-y-2">
                        <p className="text-xs font-bold uppercase tracking-wider text-[#d4a242]">
                          {dict.clients.needsLabel}
                        </p>
                        <ul className="space-y-1.5">
                          {cat.needs.map((need) => (
                            <li
                              key={need}
                              className="flex items-start gap-2 text-sm text-slate-700"
                            >
                              <CheckCircle2 className="h-4 w-4 text-[#d4a242] shrink-0 mt-0.5" />
                              <span>{need}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100">
                      <Link
                        href={`${getLocalizedPath(locale, "contact")}?category=${cat.key}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0a1424] hover:text-[#d4a242]"
                      >
                        <span>{dict.common.requestInfo}</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>

          {/* Commercial & Technical Partnerships */}
          <div className="rounded-3xl bg-slate-50 border border-slate-200 p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#d4a242]">
                <Handshake className="h-4 w-4" />
                <span>{dict.clients.partnershipsTitle}</span>
              </div>
              <p className="text-slate-700 leading-relaxed">
                {dict.clients.partnershipsDesc}
              </p>
            </div>
            <Link
              href={`${getLocalizedPath(locale, "contact")}?category=partner`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0a1424] text-white px-6 py-3.5 text-sm font-bold hover:bg-[#132238] transition-colors shrink-0"
            >
              <span>{dict.clients.partnershipsCta}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
