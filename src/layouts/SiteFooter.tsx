import Link from "next/link";
import { Mail, MapPin, Phone, Shield } from "lucide-react";
import type { Dictionary, Locale, SiteSettings } from "@/types";
import { getLocalizedPath } from "@/i18n/routes";

interface SiteFooterProps {
  locale: Locale;
  dict: Dictionary;
  settings: SiteSettings;
}

export function SiteFooter({ locale, dict, settings }: SiteFooterProps) {
  const year = 2026;

  return (
    <footer className="bg-[#0a1424] text-slate-300 mt-auto border-t border-[#d4a242]/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-16 rounded-lg overflow-hidden border border-[#d4a242]/40 bg-[#132238] shrink-0">
                <img
                  src={settings.logoUrl || "/logos/official-logo.jpg"}
                  alt={settings.companyName}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="font-extrabold text-white text-sm">
                  {settings.companyName}
                </p>
                <p className="text-[11px] font-bold tracking-wider uppercase text-[#d4a242]">
                  {locale === "fr" ? settings.sloganFr : settings.sloganEn}
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-300/90 leading-relaxed">
              {locale === "fr" ? settings.footerNoteFr : settings.footerNoteEn}
            </p>
            <p className="text-xs italic text-[#e8c67a]">
              « {locale === "fr" ? settings.signatureFr : settings.signatureEn} »
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#d4a242] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href={getLocalizedPath(locale, "home")} className="hover:text-white transition-colors">
                  {dict.nav.home}
                </Link>
              </li>
              <li>
                <Link href={getLocalizedPath(locale, "about")} className="hover:text-white transition-colors">
                  {dict.nav.about}
                </Link>
              </li>
              <li>
                <Link href={getLocalizedPath(locale, "activities")} className="hover:text-white transition-colors">
                  {dict.nav.activities}
                </Link>
              </li>
              <li>
                <Link href={getLocalizedPath(locale, "services")} className="hover:text-white transition-colors">
                  {dict.nav.services}
                </Link>
              </li>
              <li>
                <Link href={getLocalizedPath(locale, "projects")} className="hover:text-white transition-colors">
                  {dict.nav.projects}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#d4a242] mb-4">
              {dict.nav.contact}
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-[#d4a242] shrink-0 mt-0.5" />
                <span>{settings.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-[#d4a242] shrink-0 mt-0.5" />
                <span>{settings.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#d4a242] shrink-0 mt-0.5" />
                <span>{locale === "fr" ? settings.addressFr : settings.addressEn}</span>
              </li>
            </ul>
          </div>

          {/* Quick Actions & Legal */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#d4a242]">
              {dict.nav.legal}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href={getLocalizedPath(locale, "submitNeed")} className="hover:text-white transition-colors">
                  {dict.common.submitNeedBtn}
                </Link>
              </li>
              <li>
                <Link href={getLocalizedPath(locale, "clients")} className="hover:text-white transition-colors">
                  {dict.nav.clients}
                </Link>
              </li>
              <li>
                <Link href={getLocalizedPath(locale, "legal")} className="hover:text-white transition-colors">
                  {dict.nav.legal}
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
                >
                  <Shield className="h-3.5 w-3.5 text-[#d4a242]" />
                  <span>{dict.common.adminLink}</span>
                </Link>
              </li>
            </ul>
            {(settings.tiktokName || settings.facebookUrl || settings.linkedinUrl || settings.instagramUrl) && (
              <div className="pt-2 flex flex-wrap gap-3 text-xs text-slate-300">
                {settings.tiktokName && (
                  <a
                    href={settings.tiktokUrl || `https://www.tiktok.com/search?q=${encodeURIComponent(settings.tiktokName)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 hover:text-white hover:border-[#d4a242]/50 transition-colors"
                  >
                    <span>TikTok : {settings.tiktokName}</span>
                  </a>
                )}
                {settings.linkedinUrl && (
                  <a href={settings.linkedinUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
                    LinkedIn
                  </a>
                )}
                {settings.facebookUrl && (
                  <a href={settings.facebookUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
                    Facebook
                  </a>
                )}
                {settings.instagramUrl && (
                  <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
                    Instagram
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {year} {settings.companyName}. {dict.common.allRightsReserved}
          </p>
          <p>{settings.cityCountry}</p>
        </div>
      </div>
    </footer>
  );
}
