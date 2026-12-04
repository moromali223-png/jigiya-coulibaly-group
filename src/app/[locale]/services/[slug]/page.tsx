import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ShieldCheck, Clock, MessageCircle } from "lucide-react";
import { isValidLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getCachedServices, getCachedSiteSettings } from "@/lib/cached-public-data";
import { getLocalizedPath } from "@/i18n/routes";

export const instant = false;

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();
  const typedLocale = locale as Locale;

  const [dict, services, settings] = await Promise.all([
    getDictionary(typedLocale),
    getCachedServices(),
    getCachedSiteSettings(),
  ]);

  const service = services.find((s) => s.activitySlug === slug);
  if (!service) notFound();

  const title = typedLocale === "fr" ? service.titleFr : service.titleEn;
  const desc = typedLocale === "fr" ? service.descriptionFr : service.descriptionEn;
  const need = typedLocale === "fr" ? service.needAddressedFr : service.needAddressedEn;
  const items = typedLocale === "fr" ? service.itemsConcernedFr : service.itemsConcernedEn;
  const modeBadge = dict.services.modeBadges[service.interventionMode];

  const cleanWa = settings.whatsapp.replace(/[^\d]/g, "");
  const whatsappUrl = cleanWa
    ? `https://wa.me/${cleanWa}`
    : getLocalizedPath(typedLocale, "contact");

  return (
    <div className="bg-white">
      {/* Header / Breadcrumb */}
      <div className="pt-32 pb-12 bg-slate-50 border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href={getLocalizedPath(typedLocale, "services")}
            className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-[#0a1424] transition-colors mb-8"
          >
            <ArrowLeft className="h-3 w-3" />
            <span>Retour aux services</span>
          </Link>
          <div className="max-w-4xl space-y-6">
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4a242]/10 text-[#d4a242] text-[9px] font-black uppercase tracking-widest">
               {dict.services.categories[service.categoryKey]}
             </div>
             <h1 className="text-4xl md:text-6xl font-black text-[#0a1424] tracking-tighter leading-tight">
               {title}
             </h1>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">

            {/* Left Column: Details */}
            <div className="lg:col-span-2 space-y-16">
              <section className="space-y-6">
                <h2 className="text-2xl font-black text-[#0a1424] uppercase tracking-tight flex items-center gap-3">
                  <span className="w-8 h-1 bg-[#d4a242]" />
                  Présentation complète
                </h2>
                <p className="text-lg text-slate-600 leading-relaxed font-medium">
                  {desc}
                </p>
              </section>

              <section className="p-10 rounded-[2.5rem] bg-[#0a1424] text-white space-y-8">
                <h3 className="text-xl font-black uppercase tracking-widest text-[#d4a242]">Besoins auxquels nous répondons</h3>
                <p className="text-slate-300 leading-relaxed">{need}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                   <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-[#d4a242] shrink-0" />
                      <span className="text-sm font-bold">Solutions sur mesure</span>
                   </div>
                   <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-[#d4a242] shrink-0" />
                      <span className="text-sm font-bold">Fiabilité & Rapidité</span>
                   </div>
                </div>
              </section>

              {items.length > 0 && (
                <section className="space-y-8">
                  <h2 className="text-2xl font-black text-[#0a1424] uppercase tracking-tight flex items-center gap-3">
                    <span className="w-8 h-1 bg-[#d4a242]" />
                    Prestations & Exemples
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {items.map((item) => (
                      <div key={item} className="flex items-center gap-4 p-6 rounded-2xl border border-slate-100 bg-slate-50/50">
                        <div className="w-2 h-2 rounded-full bg-[#d4a242]" />
                        <span className="text-sm font-black text-[#0a1424] uppercase tracking-wide">{item}</span>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Right Column: Sidebar / CTA */}
            <div className="space-y-8">
              <div className="sticky top-32 p-8 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-100 bg-white space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Mode d'intervention</span>
                    <ShieldCheck className="h-5 w-5 text-[#d4a242]" />
                  </div>
                  <p className="text-lg font-black text-[#0a1424] leading-tight">{modeBadge}</p>
                </div>

                <div className="h-px bg-slate-100" />

                <div className="space-y-6">
                  <Link
                    href={`${getLocalizedPath(typedLocale, "submitNeed")}?service=${encodeURIComponent(title)}`}
                    className="w-full inline-flex items-center justify-center gap-3 rounded-xl bg-[#d4a242] py-4 text-sm font-black uppercase tracking-widest text-[#0a1424] hover:bg-[#0a1424] hover:text-white transition-all"
                  >
                    <span>Soumettre un besoin</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    className="w-full inline-flex items-center justify-center gap-3 rounded-xl border border-slate-200 py-4 text-sm font-black uppercase tracking-widest text-[#0a1424] hover:bg-slate-50 transition-all"
                  >
                    <MessageCircle className="h-4 w-4 text-[#25D366]" />
                    <span>WhatsApp</span>
                  </a>
                </div>

                <div className="pt-4">
                   <p className="text-[10px] text-center text-slate-400 font-bold uppercase tracking-tighter">
                     Réponse sous 24h ouvrées
                   </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
