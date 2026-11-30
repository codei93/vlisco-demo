"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { emptyDraft, demoProfile, demoAddress, type CheckoutDraft, type DemoOrder } from "@/lib/checkout";
interface CheckoutState {
  draft: CheckoutDraft; patch: (value: Partial<CheckoutDraft>) => void;
  orders: DemoOrder[]; addOrder: (order: DemoOrder) => void;
  profile: typeof demoProfile; setProfile: (value: typeof demoProfile) => void;
  signedIn: boolean; enterDemo: () => void; signOut: () => void;
  savedAddress: boolean; saveAddress: () => void; removeAddress: () => void;
}
const Context = createContext<CheckoutState | null>(null);
export function CheckoutProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState(emptyDraft);
  const [orders, setOrders] = useState<DemoOrder[]>([]);
  const [profile, setProfile] = useState(demoProfile);
  const [signedIn, setSignedIn] = useState(false);
  const [savedAddress, setSavedAddress] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("vlisco-checkout-demo");
      if (raw) {
        const value = JSON.parse(raw);
        if (value?.version === 1) {
          setDraft({ ...emptyDraft, ...value.draft });
          if (Array.isArray(value.orders)) setOrders(value.orders);
          if (value.profile?.email) setProfile(value.profile);
          setSignedIn(value.signedIn === true); setSavedAddress(value.savedAddress === true);
        }
      }
    } catch { /* Storage is optional in private browsing. */ }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try { sessionStorage.setItem("vlisco-checkout-demo", JSON.stringify({ version: 1, draft, orders, profile, signedIn, savedAddress })); } catch { /* Keep the in-memory flow usable. */ }
  }, [ready, draft, orders, profile, signedIn, savedAddress]);
  return <Context.Provider value={{ draft, patch: v => setDraft(d => ({ ...d, ...v })), orders, addOrder: o => setOrders(items => items.some(i => i.id === o.id) ? items : [o, ...items]), profile, setProfile, signedIn,
    enterDemo: () => { setSignedIn(true); setDraft(d => ({ ...d, ...profile, ...(savedAddress ? {} : demoAddress) })); setSavedAddress(true); },
    signOut: () => { setSignedIn(false); setDraft(emptyDraft); setProfile(demoProfile); setSavedAddress(false); },
    savedAddress, saveAddress: () => setSavedAddress(true), removeAddress: () => setSavedAddress(false),
  }}>{children}</Context.Provider>;
}
export function useCheckout() { const value = useContext(Context); if (!value) throw new Error("CheckoutProvider required"); return value; }