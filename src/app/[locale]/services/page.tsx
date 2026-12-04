import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { isValidLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getCachedServices, getCachedSiteSettings } from "@/lib/cached-public-data";
import { ServicesExplorer } from "@/sections/ServicesExplorer";
import { getLocalizedPath } from "@/i18n/routes";

export const instant = false;

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const typedLocale = locale as Locale;

  const [dict, services, settings] = await Promise.all([
    getDictionary(typedLocale),
    getCachedServices(),
    getCachedSiteSettings(),
  ]);

  const cleanWa = settings.whatsapp.replace(/[^\d]/g, "");
  const whatsappUrl = cleanWa
    ? `https://wa.me/${cleanWa}`
    : getLocalizedPath(typedLocale, "contact");

  return (
    <div className="bg-white min-h-screen">
      {/* 2. NEW HERO SECTION */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-[#0a1424]">
        {/* Background Accents */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#d4a242]/5 skew-x-12 translate-x-32" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-8">
            <div className="inline-flex items-center gap-3">
              <div className="h-px w-8 bg-[#d4a242]" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#d4a242]">
                NOS EXPERTISES ET SOLUTIONS
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] tracking-tighter">
              Des solutions concrètes pour répondre à <span className="text-[#d4a242]">vos besoins.</span>
            </h1>

            <p className="text-lg md:text-xl text-slate-300 leading-relaxed font-medium">
              De l'approvisionnement à la coordination de projets, nous accompagnons les organisations et les particuliers dans la recherche, l'acquisition et la mise en œuvre de solutions adaptées.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                href={getLocalizedPath(typedLocale, "submitNeed")}
                className="inline-flex items-center gap-3 rounded-2xl bg-[#d4a242] px-8 py-5 text-sm font-black uppercase tracking-wider text-[#0a1424] hover:bg-white transition-all group"
              >
                <span>Présenter mon besoin</span>
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3 & 4. CATEGORIES & SERVICES EXPLORER */}
      <section className="py-24 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ServicesExplorer
            locale={typedLocale}
            dict={dict}
            services={services}
          />
        </div>
      </section>

      {/* 6. FINAL CALL TO ACTION */}
      <section className="py-24 bg-[#0a1424] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_30%,#d4a242,transparent_70%)]" />
        </div>

        <div className="relative mx-auto max-w-4xl px-4 text-center space-y-10">
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter">
            Vous avez un besoin spécifique ?
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto font-medium">
            Expliquez-nous votre besoin. Notre équipe étudiera votre demande afin de vous proposer une solution adaptée.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={getLocalizedPath(typedLocale, "submitNeed")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-2xl bg-white px-10 py-5 text-sm font-black uppercase tracking-wider text-[#0a1424] hover:bg-[#d4a242] transition-all"
            >
              <span>Soumettre un besoin</span>
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-10 py-5 text-sm font-black uppercase tracking-wider text-white hover:scale-105 transition-all"
            >
              <MessageCircle className="h-5 w-5 fill-current" />
              <span>Nous contacter sur WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
