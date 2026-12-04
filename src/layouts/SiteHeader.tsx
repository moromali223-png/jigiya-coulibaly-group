"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import type { Dictionary, Locale, SiteSettings } from "@/types";
import { getLocalizedPath, switchLocalePath, type PageKey } from "@/i18n/routes";
import { cn } from "@/lib/utils";

interface SiteHeaderProps {
  locale: Locale;
  dict: Dictionary;
  settings: SiteSettings;
}

const NAV_ITEMS: { key: PageKey; labelKey: keyof Dictionary["nav"] }[] = [
  { key: "home", labelKey: "home" },
  { key: "activities", labelKey: "activities" },
  { key: "services", labelKey: "services" },
  { key: "projects", labelKey: "projects" },
  { key: "about", labelKey: "about" },
  { key: "contact", labelKey: "contact" },
];

export function SiteHeader({ locale, dict, settings }: SiteHeaderProps) {
  const pathname = usePathname() || `/${locale}`;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const otherLocale: Locale = locale === "fr" ? "en" : "fr";
  const switchHref = switchLocalePath(pathname, otherLocale);
  const cleanWa = settings.whatsapp.replace(/[^\d]/g, "");
  const whatsappUrl = cleanWa
    ? `https://wa.me/${cleanWa}`
    : getLocalizedPath(locale, "contact");
  const homeHref = getLocalizedPath(locale, "home");
  const closeLabel = locale === "fr" ? "Fermer le menu" : "Close menu";
  const openLabel = locale === "fr" ? "Ouvrir le menu" : "Open menu";
  const navLabel = locale === "fr" ? "Navigation principale" : "Main navigation";

  function isActive(key: PageKey) {
    const href = getLocalizedPath(locale, key);
    return pathname === href || (key !== "home" && pathname.startsWith(`${href}/`));
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="hidden bg-[#0a1424] text-white sm:block">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#e8c67a]">
            Solutions <span className="px-1 text-white/30">/</span> Services{" "}
            <span className="px-1 text-white/30">/</span> Innovation
          </p>
          <div className="flex items-center gap-5 text-[11px] font-medium text-slate-300">
            <a
              href={`tel:${settings.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-[#d4a242]" />
              <span>{settings.phone}</span>
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-[#d4a242]" />
              Bamako, Mali
            </span>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "border-b border-slate-200/80 bg-white transition-shadow duration-200",
          scrolled ? "shadow-md shadow-slate-900/5" : "shadow-sm shadow-slate-900/[0.02]"
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href={homeHref}
            className="group flex min-w-0 shrink-0 items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a242] focus-visible:ring-offset-2"
            aria-label={settings.companyName}
          >
            <span className="flex h-11 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-[#0a1424] p-1.5">
              <img
                src={settings.logoUrl || "/logos/official-logo.jpg"}
                alt=""
                className="h-full w-full object-contain"
              />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="max-w-[200px] truncate text-sm font-extrabold leading-tight tracking-tight text-[#0a1424] sm:max-w-none sm:text-base">
                {settings.companyName}
              </span>
              <span className="mt-1 hidden text-[9px] font-bold uppercase tracking-[0.13em] text-[#a87c28] sm:block">
                {locale === "fr" ? settings.sloganFr : settings.sloganEn}
              </span>
            </span>
          </Link>

          <nav aria-label={navLabel} className="hidden items-center gap-0.5 xl:flex">
            {NAV_ITEMS.map((item) => {
              const href = getLocalizedPath(locale, item.key);
              const active = isActive(item.key);
              return (
                <Link
                  key={item.key}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative rounded-lg px-2.5 py-2 text-[11px] font-semibold transition-colors 2xl:px-3",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a242] focus-visible:ring-offset-2",
                    active
                      ? "bg-[#f8f5ed] text-[#0a1424]"
                      : "text-slate-600 hover:bg-slate-50 hover:text-[#0a1424]"
                  )}
                >
                  {dict.nav[item.labelKey]}
                  <span
                    className={cn(
                      "absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-[#d4a242] transition-opacity",
                      active ? "opacity-100" : "opacity-0"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Link
              href={switchHref}
              aria-label={`${dict.common.language}: ${otherLocale.toUpperCase()}`}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 text-xs font-bold text-slate-700 transition-colors hover:border-[#d4a242]/50 hover:bg-[#fcfaf5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a242] focus-visible:ring-offset-2"
            >
              <Globe className="h-4 w-4 text-[#a87c28]" />
              <span>{otherLocale.toUpperCase()}</span>
            </Link>
            <Link
              href={getLocalizedPath(locale, "submitNeed")}
              className="hidden h-10 items-center gap-2 rounded-lg bg-[#0a1424] px-4 text-xs font-bold text-white transition-colors hover:bg-[#d4a242] hover:text-[#0a1424] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a242] focus-visible:ring-offset-2 sm:inline-flex"
            >
              <span>{dict.common.submitNeedBtn}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={mobileOpen ? closeLabel : openLabel}
              aria-controls="mobile-navigation"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#0a1424] transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a242] focus-visible:ring-offset-2 xl:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "fixed inset-0 z-50 bg-[#0a1424]/45 backdrop-blur-[2px] transition-opacity duration-200 xl:hidden",
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        aria-hidden={!mobileOpen}
      >
        <button
          type="button"
          tabIndex={mobileOpen ? 0 : -1}
          aria-label={closeLabel}
          onClick={() => setMobileOpen(false)}
          className="absolute inset-0 h-full w-full cursor-default"
        />
        <aside
          id="mobile-navigation"
          role="dialog"
          aria-modal={mobileOpen}
          aria-label={navLabel}
          className={cn(
            "absolute inset-y-0 right-0 flex w-[min(88vw,380px)] flex-col bg-white shadow-2xl transition-transform duration-300 ease-out",
            mobileOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex h-[73px] items-center justify-between border-b border-slate-200 px-5">
            <Link
              href={homeHref}
              onClick={() => setMobileOpen(false)}
              className="flex min-w-0 items-center gap-3"
            >
              <span className="flex h-10 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#0a1424] p-1.5">
                <img
                  src={settings.logoUrl || "/logos/official-logo.jpg"}
                  alt=""
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="truncate text-sm font-extrabold text-[#0a1424]">
                {settings.companyName}
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label={closeLabel}
              className="ml-3 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#0a1424] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a242]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label={navLabel} className="flex-1 overflow-y-auto px-4 py-6">
            <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
              {navLabel}
            </p>
            <div className="space-y-1">
              {NAV_ITEMS.map((item, index) => {
                const href = getLocalizedPath(locale, item.key);
                const active = isActive(item.key);
                return (
                  <Link
                    key={item.key}
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex min-h-12 items-center gap-3 rounded-xl px-3 text-sm font-semibold transition-colors",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a242]",
                      active
                        ? "bg-[#0a1424] text-white"
                        : "text-slate-700 hover:bg-slate-50 hover:text-[#0a1424]"
                    )}
                  >
                    <span
                      className={cn(
                        "w-6 font-mono text-[10px] font-bold",
                        active ? "text-[#e8c67a]" : "text-slate-400"
                      )}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1">{dict.nav[item.labelKey]}</span>
                    <ArrowRight
                      className={cn(
                        "h-4 w-4",
                        active ? "text-[#e8c67a]" : "text-slate-300"
                      )}
                    />
                  </Link>
                );
              })}
            </div>
          </nav>

          <div className="space-y-3 border-t border-slate-200 bg-slate-50 p-5">
            <Link
              href={getLocalizedPath(locale, "submitNeed")}
              onClick={() => setMobileOpen(false)}
              className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#d4a242] px-4 text-sm font-bold text-[#0a1424] transition-colors hover:bg-[#c39234] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1424] focus-visible:ring-offset-2"
            >
              <span>{dict.common.submitNeedBtn}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsappUrl}
              target={cleanWa ? "_blank" : undefined}
              rel={cleanWa ? "noopener noreferrer" : undefined}
              onClick={() => setMobileOpen(false)}
              className="flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-[#0a1424] transition-colors hover:border-emerald-300 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
            >
              <MessageCircle className="h-4 w-4 text-emerald-600" />
              <span>{dict.common.whatsappBtn}</span>
            </a>
          </div>
        </aside>
      </div>
    </header>
  );
}
