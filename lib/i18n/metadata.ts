import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";

/**
 * Chemin public d'une page pour une locale donnée.
 * `fr` (locale par défaut) n'a pas de préfixe, `en` est servi sous `/en`.
 */
export function localizedPath(locale: string, path: string): string {
  const clean = path === "/" ? "" : path;
  if (locale === routing.defaultLocale) return clean || "/";
  return `/${locale}${clean}`;
}

/** Canonical propre à la locale + liens hreflang vers chaque version. */
export function localizedAlternates(locale: string, path: string): Metadata["alternates"] {
  return {
    canonical: localizedPath(locale, path),
    languages: {
      ...Object.fromEntries(routing.locales.map((l) => [l, localizedPath(l, path)])),
      "x-default": localizedPath(routing.defaultLocale, path),
    },
  };
}

/**
 * Métadonnées d'une page statique, lues dans le namespace `pageMeta.<key>`
 * des fichiers `messages/{fr,en}.json`.
 * `path` absent = pas de canonical (pages non indexées).
 */
export async function buildPageMetadata({
  locale,
  key,
  path,
  robots,
}: {
  locale: string;
  key: string;
  path?: string;
  robots?: Metadata["robots"];
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "pageMeta" });
  return {
    title: t(`${key}.title`),
    description: t(`${key}.description`),
    ...(path ? { alternates: localizedAlternates(locale, path) } : {}),
    ...(robots ? { robots } : {}),
  };
}
