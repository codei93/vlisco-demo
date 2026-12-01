import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "@/styles.css";
import { isLocale, locales, type Locale } from "@/lib/i18n";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const baseMetadata = {
  authors: [{ name: "Vlisco" }],
  openGraph: { type: "website" as const },
  twitter: { card: "summary_large_image" as const },
  icons: { icon: "/favicon.png" },
};

const metadataByLocale: Record<Locale, Metadata> = {
  en: {
    ...baseMetadata,
    title: "Vlisco — The Original Prints",
    description:
      "Discover the world of Vlisco. Original Dutch wax fabrics, extraordinary design and a shared creative heritage since 1846.",
  },
  fr: {
    ...baseMetadata,
    title: "Vlisco — Les imprimés originaux",
    description:
      "Découvrez le monde de Vlisco. Imprimés wax néerlandais originaux, design extraordinaire et héritage créatif partagé depuis 1846.",
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const active: Locale = isLocale(locale) ? locale : "en";
  return {
    ...metadataByLocale[active],
    alternates: {
      languages: { en: "/en", fr: "/fr" },
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={locale}>
      <body>{children}</body>
    </html>
  );
}
