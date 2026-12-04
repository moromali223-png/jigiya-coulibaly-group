import { notFound } from "next/navigation";
import { ExternalLink, MapPin } from "lucide-react";
import { isValidLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getCachedSiteSettings } from "@/lib/cached-public-data";

export default async function LocatePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const typedLocale = locale as Locale;

  const [dict, settings] = await Promise.all([
    getDictionary(typedLocale),
    getCachedSiteSettings(),
  ]);

  const lat = Number.parseFloat(settings.mapLat) || 12.675222;
  const lng = Number.parseFloat(settings.mapLng) || -7.943444;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${
    lng - 0.015
  }%2C${lat - 0.01}%2C${lng + 0.015}%2C${lat + 0.01}&layer=mapnik&marker=${lat}%2C${lng}`;
  const directionsUrl =
    settings.googleMapsUrl ||
    `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

  return (
    <div className="bg-[#f7f8fa] py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm">
          <div className="bg-[#0a1424] text-white px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-[#d4a242] shrink-0 mt-0.5" />
              <div>
                <h1 className="text-lg sm:text-xl font-extrabold">
                  {dict.contact.mapTitle} — {settings.cityCountry}
                </h1>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                  {typedLocale === "fr"
                    ? settings.addressFr
                    : settings.addressEn}
                </p>
              </div>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#d4a242] hover:bg-[#c39234] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#0a1424] transition-colors shrink-0"
            >
              <span>{dict.contact.directionsBtn}</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <iframe
            title={dict.contact.mapTitle}
            src={osmEmbedUrl}
            className="w-full h-[520px] sm:h-[600px] border-0"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}
