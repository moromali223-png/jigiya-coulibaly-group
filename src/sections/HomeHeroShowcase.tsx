"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import type { Activity, Locale } from "@/types";
import { getActivityDetailPath } from "@/i18n/routes";
import { getActivityImageUrl } from "@/lib/activity-images";
import { DomainIcon } from "@/components/DomainIcon";

export function HomeHeroShowcase({
  activities,
  locale,
}: {
  activities: Activity[];
  locale: Locale;
}) {
  const slides = activities.slice(0, 4);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const autoPlay = !prefersReducedMotion && !isPaused && !isHovered && !isFocused;

  useEffect(() => {
    if (!autoPlay || slides.length < 2) return;

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % slides.length);
    }, 6200);

    return () => window.clearInterval(intervalId);
  }, [autoPlay, slides.length]);

  if (slides.length === 0) return null;

  const active = slides[activeIndex] ?? slides[0];
  if (!active) return null;

  const title = locale === "fr" ? active.titleFr : active.titleEn;
  const summary = locale === "fr" ? active.summaryFr : active.summaryEn;
  const exploreLabel =
    locale === "fr" ? "Découvrir ce domaine" : "Explore this area";

  return (
    <div
      className="space-y-3.5"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(event) => {
        const nextTarget = event.relatedTarget;
        if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
          setIsFocused(false);
        }
      }}
    >
      <div className="overflow-hidden rounded-2xl border border-[#d4a242]/35 bg-[#132238] p-2.5 shadow-2xl">
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#0a1424]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.slug}
              initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute inset-0"
            >
              <motion.img
                src={getActivityImageUrl(active)}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scale: [1, 1.035, 1], y: [0, -4, 0] }
                }
                transition={{
                  duration: 7,
                  repeat: prefersReducedMotion ? 0 : Infinity,
                  ease: "easeInOut",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07111f] via-[#07111f]/45 to-[#07111f]/5" />

              <div className="absolute inset-0 flex flex-col justify-between p-4 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0a1424]/55 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#f0d99e] backdrop-blur-md">
                    <DomainIcon name={active.icon} className="h-3.5 w-3.5" />
                    {locale === "fr" ? "Pôle" : "Division"} 0
                    {activeIndex + 1}
                  </span>

                  {!prefersReducedMotion && slides.length > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        const resume = isPaused;
                        setIsPaused(!isPaused);
                        if (resume) setIsFocused(false);
                      }}
                      aria-label={
                        isPaused
                          ? locale === "fr"
                            ? "Reprendre l’animation"
                            : "Resume animation"
                          : locale === "fr"
                            ? "Mettre l’animation en pause"
                            : "Pause animation"
                      }
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#0a1424]/55 text-white backdrop-blur-md transition-colors hover:bg-white/15"
                    >
                      {isPaused ? (
                        <Play className="h-4 w-4" />
                      ) : (
                        <Pause className="h-4 w-4" />
                      )}
                    </button>
                  )}
                </div>

                <div className="max-w-lg space-y-2.5">
                  <h2 className="text-xl font-extrabold leading-tight text-white sm:text-2xl">
                    {title}
                  </h2>
                  <p className="line-clamp-2 text-xs leading-relaxed text-slate-200 sm:text-sm">
                    {summary}
                  </p>
                  <Link
                    href={getActivityDetailPath(locale, active.slug)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#d4a242] px-4 py-2.5 text-xs font-bold text-[#0a1424] transition-colors hover:bg-[#e8c67a]"
                  >
                    {exploreLabel}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {slides.map((activity, index) => {
          const activityTitle =
            locale === "fr" ? activity.titleFr : activity.titleEn;
          const isActive = index === activeIndex;

          return (
            <button
              key={activity.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-pressed={isActive}
              aria-label={`${locale === "fr" ? "Afficher le domaine" : "Show area"}: ${activityTitle}`}
              className={`flex min-w-0 items-center gap-2 rounded-xl border p-2 text-left transition-colors ${
                isActive
                  ? "border-[#d4a242]/70 bg-[#d4a242]/10"
                  : "border-white/10 bg-[#132238]/80 hover:border-[#d4a242]/45 hover:bg-[#192c47]"
              }`}
            >
              <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-white/10">
                <img
                  src={getActivityImageUrl(activity)}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="min-w-0">
                <span className="block text-[9px] font-bold uppercase tracking-wider text-[#e8c67a]">
                  0{index + 1}
                </span>
                <span className="block truncate text-[11px] font-bold text-white">
                  {activityTitle}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
