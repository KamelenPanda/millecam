import { company } from "@/lib/company";
import type { MetadataRoute } from "next";
import { locales, defaultLocale, pageKeys, pageHref, type Locale } from "@/lib/i18n";

function languageAlternates(key: Parameters<typeof pageHref>[1] | null) {
  const languages: Partial<Record<Locale | "x-default", string>> = {};
  for (const locale of locales) {
    const href = key ? pageHref(locale, key) : locale === defaultLocale ? "/" : `/${locale}`;
    languages[locale] = `${company.website}${href}`;
  }
  languages["x-default"] = languages[defaultLocale];
  return languages;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    const homeHref = locale === defaultLocale ? "/" : `/${locale}`;
    entries.push({
      url: `${company.website}${homeHref}`,
      alternates: { languages: languageAlternates(null) },
    });

    for (const key of pageKeys) {
      entries.push({
        url: `${company.website}${pageHref(locale, key)}`,
        alternates: { languages: languageAlternates(key) },
      });
    }
  }

  return entries;
}
