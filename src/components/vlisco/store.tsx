"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { type BagItem, updateBag, restoreBag } from "@/lib/bag";
type Panel = "bag" | "search" | "locale" | "account" | null;
type Locale = { country: string; language: string; currency: string };
interface Store {
  bag: BagItem[];
  add: (id: string, quantity?: number) => void;
  setQuantity: (id: string, quantity: number) => void;
  panel: Panel;
  setPanel: (p: Panel) => void;
  locale: Locale;
  setLocale: (l: Locale) => void;
  money: (n: number) => string;
  t: (en: string, fr: string) => string;
}
const StoreContext = createContext<Store | null>(null);
export function StoreProvider({ children }: { children: ReactNode }) {
  const [bag, setBag] = useState<BagItem[]>([]);
  const [ready, setReady] = useState(false);
  const [panel, setPanel] = useState<Panel>(null);
  const [locale, setLocale] = useState<Locale>({
    country: "International",
    language: "English",
    currency: "USD",
  });
  useEffect(() => {
    try {
      setBag(restoreBag(JSON.parse(localStorage.getItem("vlisco-demo-bag") ?? "[]")));
      const l: unknown = JSON.parse(localStorage.getItem("vlisco-locale") ?? "null");
      if (
        typeof l === "object" &&
        l !== null &&
        "country" in l &&
        "language" in l &&
        "currency" in l &&
        typeof l.country === "string" &&
        typeof l.language === "string" &&
        typeof l.currency === "string" &&
        ["USD", "EUR", "GBP", "XOF"].includes(l.currency)
      )
        setLocale({ country: l.country, language: l.language, currency: l.currency });
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem("vlisco-demo-bag", JSON.stringify(bag));
        localStorage.setItem("vlisco-locale", JSON.stringify(locale));
      } catch {}
  }, [bag, locale, ready]);
  const setQuantity = (id: string, q: number) => setBag((items) => updateBag(items, id, q));
  const add = (id: string, q = 1) => {
    setBag((items) => updateBag(items, id, (items.find((i) => i.id === id)?.quantity ?? 0) + q));
    setPanel("bag");
  };
  const rates: Record<string, number> = { USD: 1, EUR: 0.92, GBP: 0.77, XOF: 603 };
  const money = (n: number) =>
    new Intl.NumberFormat(locale.language === "Français" ? "fr-FR" : "en-US", {
      style: "currency",
      currency: locale.currency,
      maximumFractionDigits: locale.currency === "XOF" ? 0 : 2,
    }).format(n * (rates[locale.currency] ?? 1));
  return (
    <StoreContext.Provider
      value={{
        bag,
        add,
        setQuantity,
        panel,
        setPanel,
        locale,
        setLocale,
        money,
        t: (en, fr) => (locale.language === "Français" ? fr : en),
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
