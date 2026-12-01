"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useParams } from "next/navigation";
import { type BagItem, updateBag, restoreBag } from "@/lib/bag";
import { languageFor, localeCurrency, localeFromParams, type Locale } from "@/lib/i18n";

type Panel = "bag" | "search" | "locale" | "account" | null;
type LocalePreferences = { country: string; language: string; currency: string };
const currencies = ["USD", "EUR", "GBP", "XOF"] as const;

interface Store {
  bag: BagItem[];
  add: (id: string, quantity?: number) => void;
  setQuantity: (id: string, quantity: number) => void;
  panel: Panel;
  setPanel: (p: Panel) => void;
  locale: LocalePreferences;
  localeCode: Locale;
  setLocale: (l: LocalePreferences) => void;
  money: (n: number) => string;
  t: (en: string, fr: string) => string;
}

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const params = useParams();
  const localeCode = localeFromParams(params);
  const language = languageFor(localeCode);

  const [bag, setBag] = useState<BagItem[]>([]);
  const [ready, setReady] = useState(false);
  const [panel, setPanel] = useState<Panel>(null);
  const [prefs, setPrefs] = useState<LocalePreferences>({
    country: "International",
    language,
    currency: localeCurrency(localeCode),
  });
  const previousLocale = useRef<Locale | null>(null);

  useEffect(() => {
    try {
      setBag(restoreBag(JSON.parse(localStorage.getItem("vlisco-demo-bag") ?? "[]")));
      const l: unknown = JSON.parse(localStorage.getItem("vlisco-locale") ?? "null");
      if (
        typeof l === "object" &&
        l !== null &&
        "country" in l &&
        "currency" in l &&
        typeof l.country === "string" &&
        typeof l.currency === "string" &&
        (currencies as readonly string[]).includes(l.currency)
      ) {
        const storedLocale = "locale" in l && typeof l.locale === "string" ? l.locale : undefined;
        const currency = storedLocale === localeCode ? l.currency : localeCurrency(localeCode);
        setPrefs({ country: l.country, language, currency });
      }
    } catch {}
    setReady(true);
    // Restore once on mount; locale changes are handled by the effect below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (previousLocale.current === null) {
      previousLocale.current = localeCode;
      return;
    }
    if (previousLocale.current !== localeCode) {
      previousLocale.current = localeCode;
      setPrefs((current) => ({ ...current, currency: localeCurrency(localeCode) }));
    }
  }, [localeCode]);

  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem("vlisco-demo-bag", JSON.stringify(bag));
        localStorage.setItem(
          "vlisco-locale",
          JSON.stringify({ country: prefs.country, currency: prefs.currency, locale: localeCode }),
        );
      } catch {}
  }, [bag, prefs, ready, localeCode]);

  const setQuantity = (id: string, q: number) => setBag((items) => updateBag(items, id, q));
  const add = (id: string, q = 1) => {
    setBag((items) => updateBag(items, id, (items.find((i) => i.id === id)?.quantity ?? 0) + q));
    setPanel("bag");
  };
  const rates: Record<string, number> = { USD: 1, EUR: 0.92, GBP: 0.77, XOF: 603 };
  const money = (n: number) =>
    new Intl.NumberFormat(language === "Français" ? "fr-FR" : "en-US", {
      style: "currency",
      currency: prefs.currency,
      maximumFractionDigits: prefs.currency === "XOF" ? 0 : 2,
    }).format(n * (rates[prefs.currency] ?? 1));

  return (
    <StoreContext.Provider
      value={{
        bag,
        add,
        setQuantity,
        panel,
        setPanel,
        locale: { country: prefs.country, language, currency: prefs.currency },
        localeCode,
        setLocale: (l) => setPrefs({ country: l.country, language, currency: l.currency }),
        money,
        t: (en, fr) => (language === "Français" ? fr : en),
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("StoreProvider required");
  return context;
}
