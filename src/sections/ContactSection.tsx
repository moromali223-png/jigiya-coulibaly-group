import { Suspense } from "react";
import {
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ArrowRight
} from "lucide-react";
import type { Activity, Dictionary, Locale, SiteSettings } from "@/types";
import { ContactForm } from "@/sections/ContactForm";

interface ContactSectionProps {
  locale: Locale;
  dict: Dictionary;
  settings: SiteSettings;
  activities: Activity[];
}

export function ContactSection({ locale, dict, settings, activities }: ContactSectionProps) {
  const cleanWa = settings.whatsapp.replace(/[^\d]/g, "");
  const whatsappUrl = cleanWa ? `https://wa.me/${cleanWa}` : "#";

  return (
    <section className="py-20 sm:py-28 bg-[#f4f6f9] border-t border-slate-200 overflow-hidden relative">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-[#d4a242]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-96 h-96 bg-[#0b1426]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0b1426] tracking-tight leading-tight">
            {dict.home.ctaBannerTitle}
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed font-medium">
            {dict.home.ctaBannerDesc}
          </p>
          <div className="h-1.5 w-24 bg-[#d4a242] mx-auto rounded-full mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* PARTIE GAUCHE — CONTACT ET ACCOMPAGNEMENT */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-8">
              <h3 className="text-xl font-bold text-[#0b1426] uppercase tracking-widest flex items-center gap-3">
                <span className="h-px w-8 bg-[#d4a242]" />
                {dict.home.ctaContactLeftTitle}
              </h3>

              <div className="grid gap-6">
                {/* Phone */}
                <div className="group flex items-start gap-5 p-4 rounded-2xl transition-colors hover:bg-white hover:shadow-sm border border-transparent hover:border-slate-100">
                  <div className="h-12 w-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#d4a242] group-hover:bg-[#0b1426] group-hover:text-white transition-all duration-300">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-black uppercase tracking-wider text-slate-400">
                      {dict.contact.phoneLabel}
                    </p>
                    <a
                      href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                      className="text-lg font-bold text-[#0b1426] hover:text-[#d4a242] transition-colors"
                    >
                      {settings.phone}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="group flex items-start gap-5 p-4 rounded-2xl transition-colors hover:bg-white hover:shadow-sm border border-transparent hover:border-slate-100">
                  <div className="h-12 w-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#d4a242] group-hover:bg-[#0b1426] group-hover:text-white transition-all duration-300">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-black uppercase tracking-wider text-slate-400">
                      {dict.contact.emailLabel}
                    </p>
                    <a
                      href={`mailto:${settings.email}`}
                      className="text-lg font-bold text-[#0b1426] hover:text-[#d4a242] break-all transition-colors"
                    >
                      {settings.email}
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="group flex items-start gap-5 p-4 rounded-2xl transition-colors hover:bg-white hover:shadow-sm border border-transparent hover:border-slate-100">
                  <div className="h-12 w-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#d4a242] group-hover:bg-[#0b1426] group-hover:text-white transition-all duration-300">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-black uppercase tracking-wider text-slate-400">
                      {dict.contact.addressLabel}
                    </p>
                    <p className="text-lg font-bold text-[#0b1426]">
                      {locale === "fr" ? "Bamako, Mali" : "Bamako, Mali"}
                    </p>
                  </div>
                </div>
              </div>

              {/* WhatsApp Button */}
              <div className="pt-6">
                <a
                  href={whatsappUrl}
                  target={cleanWa ? "_blank" : undefined}
                  rel={cleanWa ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 px-8 py-5 text-sm font-black uppercase tracking-[0.15em] text-white shadow-xl shadow-emerald-900/10 hover:shadow-emerald-900/20 transition-all hover:-translate-y-1 group"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>{dict.common.whatsappBtn}</span>
                  <ArrowRight className="h-4 w-4 opacity-50 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>

          {/* PARTIE DROITE — FORMULAIRE */}
          <div className="lg:col-span-7 relative">
            <div className="absolute -inset-4 bg-[#d4a242]/5 rounded-[2.5rem] blur-2xl -z-10 opacity-50" />
            <Suspense
              fallback={
                <div className="rounded-3xl border border-slate-200 bg-white p-12 shadow-xl animate-pulse">
                  <div className="h-8 w-48 bg-slate-100 rounded-lg mb-8" />
                  <div className="space-y-6">
                    <div className="h-12 bg-slate-50 rounded-xl" />
                    <div className="h-12 bg-slate-50 rounded-xl" />
                    <div className="h-32 bg-slate-50 rounded-xl" />
                  </div>
                </div>
              }
            >
              <ContactForm
                locale={locale}
                dict={dict}
                activities={activities}
                isHomePage={true}
              />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
