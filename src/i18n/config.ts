export const i18nConfig = {
  defaultLocale: "fr",
  locales: ["fr", "en"],
} as const;

export type Locale = (typeof i18nConfig)["locales"][number];

export function isValidLocale(locale: string): locale is Locale {
  return (i18nConfig.locales as readonly string[]).includes(locale);
}
