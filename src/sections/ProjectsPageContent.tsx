import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Handshake,
  Info,
  Layers,
} from "lucide-react";
import type { Dictionary, Locale } from "@/types";
import { getActivityDetailPath, getLocalizedPath } from "@/i18n/routes";
import { FadeIn } from "@/components/MotionPrimitives";

const PROJECT_HERO_IMAGE = "/images/projects/project-hero.jpg";

const CAPABILITY_IMAGES: Record<string, string> = {
  "fournitures-commerce": "/images/projects/office-equipment.jpg",
  "technologie-numerique": "/images/projects/it-deployment.jpg",
  "logistique-services": "/images/projects/logistics-delivery.jpg",
  "projets-solutions": "/images/projects/project-planning.jpg",
};

export function ProjectsPageContent({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const governancePillars =
    locale === "fr"
      ? [
          {
            num: "01",
            title: "Cadrage & Analyse",
            desc: "Compréhension précise du besoin, des contraintes terrain et du budget cible.",
          },
          {
            num: "02",
            title: "Sourcing & Comparaison",
            desc: "Consultation de fournisseurs et spécialistes qualifiés pour retenir la meilleure offre.",
          },
          {
            num: "03",
            title: "Coordination Opérationnelle",
            desc: "Pilotage des livraisons, installations et intervenants avec un point de contact unique.",
          },
          {
            num: "04",
            title: "Réception & Suivi",
            desc: "Contrôle de conformité et accompagnement jusqu'à la mise en service effective.",
          },
        ]
      : [
          {
            num: "01",
            title: "Scoping & Analysis",
            desc: "Clear understanding of requirements, field constraints, and target budget.",
          },
          {
            num: "02",
            title: "Sourcing & Benchmarking",
            desc: "Consulting vetted suppliers and specialists to select the optimal offer.",
          },
          {
            num: "03",
            title: "Operational Coordination",
            desc: "Steering deliveries, installations, and providers through a single point of contact.",
          },
          {
            num: "04",
            title: "Handover & Follow-up",
            desc: "Conformity verification and support through effective commissioning.",
          },
        ];

  return (
    <div className="bg-white">
      {/* Split Executive Hero */}
      <section className="relative overflow-hidden bg-[#0a1424] text-white py-14 sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,162,66,0.16),transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d4a242]/40 bg-[#132238] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#e8c67a]">
                <Compass className="h-3.5 w-3.5" />
                <span>JIGIYA COULIBALY GROUP</span>
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-tight">
                {dict.projectsPage.title}
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                {dict.projectsPage.subtitle}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={getLocalizedPath(locale, "submitNeed")}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#d4a242] hover:bg-[#c39234] px-6 py-3.5 text-sm font-bold text-[#0a1424] transition-colors"
                >
                  <span>{dict.common.submitNeedBtn}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href={getLocalizedPath(locale, "clients")}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 hover:bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-colors"
                >
                  <span>{dict.nav.clients}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#d4a242]/35 bg-[#132238] p-2.5 shadow-2xl">
                <img
                  src={PROJECT_HERO_IMAGE}
                  alt={dict.projectsPage.title}
                  className="w-full h-64 sm:h-72 object-cover rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Approach + Transparency */}
      <section className="py-14 bg-[#f7f8fa] border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a1424]">
                {dict.projectsPage.approachTitle}
              </h2>
              <div className="h-1 w-16 bg-[#d4a242] rounded-full" />
            </div>
            <div className="lg:col-span-7 space-y-4">
              <p className="text-slate-700 leading-relaxed text-base">
                {dict.projectsPage.approachDesc}
              </p>
              <div className="rounded-xl border border-amber-200/80 bg-white p-4 flex items-start gap-3 text-sm text-slate-700 shadow-xs">
                <Info className="h-5 w-5 text-[#d4a242] shrink-0 mt-0.5" />
                <p>{dict.projectsPage.transparencyNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Project Capabilities Grid */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#d4a242]">
              {locale === "fr" ? "Domaines d'intervention" : "Intervention Scope"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a1424]">
              {dict.projectsPage.capabilitiesTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {dict.projectsPage.capabilities.map((cap, idx) => {
              const imgSrc =
                CAPABILITY_IMAGES[cap.domain] ||
                PROJECT_HERO_IMAGE;
              return (
                <FadeIn
                  key={cap.title}
                  delay={idx * 0.1}
                  className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-[#d4a242]/50 transition-all duration-500 shadow-sm hover:shadow-2xl"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={imgSrc}
                      alt={cap.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a1424]/80 to-transparent opacity-60" />
                    <div className="absolute bottom-6 left-6">
                       <span className="text-[#e8c67a] text-xs font-bold tracking-widest uppercase bg-[#0a1424]/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                         Expertise 0{idx + 1}
                       </span>
                    </div>
                  </div>

                  <div className="p-8 space-y-4 flex-grow">
                    <h3 className="text-2xl font-black text-[#0a1424] tracking-tight">
                      {cap.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      {cap.desc}
                    </p>
                  </div>

                  <div className="px-8 py-6 bg-[#f7f8fa] border-t border-slate-100 flex items-center justify-between">
                    <Link
                      href={getActivityDetailPath(locale, cap.domain)}
                      className="text-sm font-bold text-[#0a1424] hover:text-[#d4a242] transition-colors"
                    >
                      Détails techniques
                    </Link>
                    <Link
                      href={`${getLocalizedPath(locale, "submitNeed")}?domain=${cap.domain}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#0a1424] px-5 py-2 text-xs font-bold text-white hover:bg-[#d4a242] hover:text-[#0a1424] transition-all"
                    >
                      <span>Soumettre un projet</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Governance & Execution Pillars */}
      <section className="py-16 bg-[#0a1424] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#d4a242]">
                {locale === "fr" ? "Méthode de pilotage" : "Execution Governance"}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                {locale === "fr"
                  ? "Une coordination rigoureuse à chaque étape"
                  : "Rigorous coordination at every stage"}
              </h2>
            </div>
            <Link
              href={getLocalizedPath(locale, "submitNeed")}
              className="inline-flex items-center gap-2 rounded-xl bg-[#d4a242] hover:bg-[#c39234] px-5 py-3 text-sm font-bold text-[#0a1424] shrink-0"
            >
              <ClipboardCheck className="h-4 w-4" />
              <span>{dict.common.submitNeedBtn}</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {governancePillars.map((p, idx) => {
              const Icon =
                idx === 0
                  ? Layers
                  : idx === 1
                  ? CheckCircle2
                  : idx === 2
                  ? Handshake
                  : ClipboardCheck;
              return (
                <div
                  key={p.num}
                  className="rounded-2xl border border-white/10 bg-[#132238] p-6 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-extrabold text-[#d4a242]">
                      {p.num}
                    </span>
                    <Icon className="h-5 w-5 text-[#d4a242]" />
                  </div>
                  <h3 className="font-bold text-white">{p.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
