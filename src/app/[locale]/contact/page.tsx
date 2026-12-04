import { Suspense } from "react";
import { notFound } from "next/navigation";
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { isValidLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import {
  getCachedActivities,
  getCachedSiteSettings,
} from "@/lib/cached-public-data";
import { ContactForm } from "@/sections/ContactForm";

export const instant = false;

export default async function ContactPage({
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
  const whatsappUrl = cleanWa ? `https://wa.me/${cleanWa}` : "#";
  const lat = Number.parseFloat(settings.mapLat) || 12.675222;
  const lng = Number.parseFloat(settings.mapLng) || -7.943444;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${
    lng - 0.015
  }%2C${lat - 0.01}%2C${lng + 0.015}%2C${lat + 0.01}&layer=mapnik&marker=${lat}%2C${lng}`;
  const directionsUrl =
    settings.googleMapsUrl ||
    `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

  return (
    <div className="bg-slate-50">
      <section className="bg-[#0a1424] text-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            {dict.contact.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-200 max-w-3xl">
            {dict.contact.subtitle}
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left column: Contact info & map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-5">
              <h2 className="text-xl font-extrabold text-[#0a1424]">
                {dict.contact.infoTitle}
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-[#d4a242] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-800">
                      {dict.contact.phoneLabel}
                    </p>
                    <a
                      href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                      className="text-slate-600 hover:text-[#0a1424]"
                    >
                      {settings.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-800">
                      {dict.contact.whatsappLabel}
                    </p>
                    <a
                      href={whatsappUrl}
                      target={cleanWa ? "_blank" : undefined}
                      rel={cleanWa ? "noopener noreferrer" : undefined}
                      className="text-emerald-700 font-semibold hover:underline"
                    >
                      {dict.common.whatsappBtn}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-[#d4a242] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-800">
                      {dict.contact.emailLabel}
                    </p>
                    <a
                      href={`mailto:${settings.email}`}
                      className="text-slate-600 hover:text-[#0a1424]"
                    >
                      {settings.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#d4a242] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-800">
                      {dict.contact.addressLabel}
                    </p>
                    <p className="text-slate-600">
                      Bamako, Mali
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-[#d4a242] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-800">
                      {dict.contact.hoursLabel}
                    </p>
                    <p className="text-slate-600">
                      {typedLocale === "fr"
                        ? settings.hoursFr
                        : settings.hoursEn}
                    </p>
                  </div>
                </div>

                {settings.tiktokName && (
                  <div className="flex items-start gap-3">
                    <ExternalLink className="h-5 w-5 text-[#d4a242] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-slate-800">TikTok</p>
                      <a
                        href={settings.tiktokUrl || `https://www.tiktok.com/search?q=${encodeURIComponent(settings.tiktokName)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-700 font-semibold hover:text-[#0a1424] hover:underline"
                      >
                        {settings.tiktokName}
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#0a1424] px-4 py-3 text-sm font-bold text-[#0a1424] hover:bg-[#0a1424] hover:text-white transition-colors"
              >
                <span>{dict.contact.directionsBtn}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            {/* Map Embed */}
            <div
              id="localisation"
              className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs"
            >
              <div className="px-5 py-3 border-b border-slate-100 text-xs font-bold uppercase tracking-wider text-[#0a1424]">
                {dict.contact.mapTitle} — {settings.cityCountry}
              </div>
              <iframe
                title={dict.contact.mapTitle}
                src={osmEmbedUrl}
                className="w-full h-64 border-0"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right column: Form */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
                  {dict.common.loading}
                </div>
              }
            >
              <ContactForm
                locale={typedLocale}
                dict={dict}
                activities={activities}
              />
            </Suspense>
          </div>
        </div>
      </section>
    </div>
  );
}
