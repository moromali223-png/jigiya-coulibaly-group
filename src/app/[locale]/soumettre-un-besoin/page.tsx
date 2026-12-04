import { Suspense } from "react";
import { notFound } from "next/navigation";
import { isValidLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getCachedActivities } from "@/lib/cached-public-data";
import { ContactForm } from "@/sections/ContactForm";

export const instant = false;

export default async function SubmitNeedPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const typedLocale = locale as Locale;

  const [dict, activities] = await Promise.all([
    getDictionary(typedLocale),
    getCachedActivities(),
  ]);

  return (
    <div className="bg-[#f7f8fa]">
      <section className="bg-[#0a1424] text-white py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#d4a242]">
            JIGIYA COULIBALY GROUP
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            {dict.submitNeedPage.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-300">
            {dict.submitNeedPage.subtitle}
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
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
      </section>
    </div>
  );
}
