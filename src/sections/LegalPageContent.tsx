import type { Dictionary, Locale, SiteSettings } from "@/types";

interface LegalPageContentProps {
  locale: Locale;
  dict: Dictionary;
  settings: SiteSettings;
}

export function LegalPageContent({
  locale,
  dict,
  settings,
}: LegalPageContentProps) {
  return (
    <div className="bg-white">
      <section className="bg-[#0a1424] text-white py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-3">
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            {dict.legal.title}
          </h1>
          <p className="text-base text-slate-200">{dict.legal.subtitle}</p>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10 text-slate-700 leading-relaxed">
          <div className="space-y-5">
            <h2 className="text-2xl font-extrabold text-[#0a1424]">
              {dict.legal.legalSectionTitle}
            </h2>

            <div className="rounded-2xl border border-slate-200 p-6 space-y-2">
              <h3 className="font-bold text-[#0a1424]">
                {dict.legal.publisherTitle}
              </h3>
              <p className="text-sm">
                {locale === "fr"
                  ? settings.legalEntityInfoFr
                  : settings.legalEntityInfoEn}
              </p>
              <p className="text-sm text-slate-600">
                {settings.email} • {settings.phone}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6 space-y-2">
              <h3 className="font-bold text-[#0a1424]">
                {dict.legal.hostTitle}
              </h3>
              <p className="text-sm">
                {locale === "fr"
                  ? settings.legalHostInfoFr
                  : settings.legalHostInfoEn}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6 space-y-2">
              <h3 className="font-bold text-[#0a1424]">{dict.legal.ipTitle}</h3>
              <p className="text-sm">{dict.legal.ipText}</p>
            </div>
          </div>

          <div className="space-y-5">
            <h2 className="text-2xl font-extrabold text-[#0a1424]">
              {dict.legal.privacySectionTitle}
            </h2>

            <div className="rounded-2xl border border-slate-200 p-6 space-y-2">
              <h3 className="font-bold text-[#0a1424]">
                {dict.legal.dataCollectedTitle}
              </h3>
              <p className="text-sm">{dict.legal.dataCollectedText}</p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6 space-y-2">
              <h3 className="font-bold text-[#0a1424]">
                {dict.legal.dataRetentionTitle}
              </h3>
              <p className="text-sm">{dict.legal.dataRetentionText}</p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6 space-y-2">
              <h3 className="font-bold text-[#0a1424]">
                {dict.legal.rightsTitle}
              </h3>
              <p className="text-sm">{dict.legal.rightsText}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
