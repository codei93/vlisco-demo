export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "en" || value === "fr";
}

const envDefault = process.env["NEXT_PUBLIC_DEFAULT_LOCALE"];
export const defaultLocale: Locale = isLocale(envDefault) ? envDefault : "en";

export function languageFor(locale: Locale): "English" | "Français" {
  return locale === "fr" ? "Français" : "English";
}

export function localeCurrency(locale: Locale): "USD" | "EUR" {
  return locale === "fr" ? "EUR" : "USD";
}

export function localizedHref(locale: Locale, href: string): string {
  if (!href.startsWith("/")) return href;
  const alreadyPrefixed = locales.some((l) => href === `/${l}` || href.startsWith(`/${l}/`));
  if (alreadyPrefixed) return href;
  return `/${locale}${href === "/" ? "" : href}`;
}

export function stripLocale(pathname: string): string {
  const match = pathname.match(/^\/(en|fr)(?=\/|$)/);
  if (!match) return pathname;
  const rest = pathname.slice(match[0].length);
  return rest === "" ? "/" : rest;
}

export function switchLocalePath(pathname: string, nextLocale: Locale): string {
  const rest = stripLocale(pathname);
  return `/${nextLocale}${rest === "/" ? "" : rest}`;
}

export function localeFromParams(
  params: Record<string, string | string[] | undefined> | null | undefined,
): Locale {
  const value = params?.["locale"];
  const single = Array.isArray(value) ? value[0] : value;
  return isLocale(single) ? single : defaultLocale;
}
