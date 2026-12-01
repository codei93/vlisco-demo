"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  emptyDraft,
  demoProfile,
  demoAddress,
  addressToDraftFields,
  addressInputFromDraft,
  type AddressInput,
  type CheckoutDraft,
  type DemoOrder,
  type SavedAddress,
} from "@/lib/checkout";

interface CheckoutState {
  draft: CheckoutDraft; patch: (value: Partial<CheckoutDraft>) => void;
  orders: DemoOrder[]; addOrder: (order: DemoOrder) => void;
  profile: typeof demoProfile; setProfile: (value: typeof demoProfile) => void;
  signedIn: boolean; enterDemo: () => void; signOut: () => void;
  addresses: SavedAddress[]; defaultAddress: SavedAddress | null;
  addAddress: (input: AddressInput, makeDefault?: boolean) => void;
  updateAddress: (id: string, input: AddressInput) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  saveCurrentAddress: () => void;
}

const Context = createContext<CheckoutState | null>(null);
const newAddressId = () => `addr-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

export function CheckoutProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState(emptyDraft);
  const [orders, setOrders] = useState<DemoOrder[]>([]);
  const [profile, setProfile] = useState(demoProfile);
  const [signedIn, setSignedIn] = useState(false);
  const [addresses, setAddresses] = useState<SavedAddress[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("vlisco-checkout-demo");
      if (raw) {
        const value = JSON.parse(raw);
        if (value?.version === 1 || value?.version === 2) {
          setDraft({ ...emptyDraft, ...value.draft });
          if (Array.isArray(value.orders)) setOrders(value.orders);
          if (value.profile?.email) setProfile(value.profile);
          setSignedIn(value.signedIn === true);
          if (value.version === 2 && Array.isArray(value.addresses)) {
            setAddresses(value.addresses);
          } else if (value.savedAddress === true && value.draft?.address) {
            setAddresses([{
              id: newAddressId(), label: "Delivery address", company: value.draft.company ?? "",
              address: value.draft.address, address2: value.draft.address2 ?? "",
              city: value.draft.city ?? "", region: value.draft.region ?? "",
              postal: value.draft.postal ?? "", country: value.draft.country ?? "United States",
              instructions: value.draft.instructions ?? "", isDefault: true,
            }]);
          }
        }
      }
    } catch { /* Storage is optional in private browsing. */ }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      sessionStorage.setItem("vlisco-checkout-demo", JSON.stringify({ version: 2, draft, orders, profile, signedIn, addresses }));
    } catch { /* Keep the in-memory flow usable. */ }
  }, [ready, draft, orders, profile, signedIn, addresses]);

  const defaultAddress = addresses.find((a) => a.isDefault) ?? addresses[0] ?? null;

  return (
    <Context.Provider value={{
      draft, patch: v => setDraft(d => ({ ...d, ...v })),
      orders, addOrder: o => setOrders(items => items.some(i => i.id === o.id) ? items : [o, ...items]),
      profile, setProfile, signedIn,
      enterDemo: () => {
        setSignedIn(true);
        let preferred = addresses.find(a => a.isDefault) ?? addresses[0];
        if (!preferred) {
          preferred = { ...demoAddress, id: newAddressId(), label: "Home", isDefault: true };
          setAddresses([preferred]);
        }
        setDraft(d => ({ ...d, ...profile, ...addressToDraftFields(preferred) }));
      },
      signOut: () => { setSignedIn(false); setDraft(emptyDraft); setProfile(demoProfile); setAddresses([]); },
      addresses, defaultAddress,
      addAddress: (input, makeDefault = false) => setAddresses(list => {
        const shouldDefault = makeDefault || list.length === 0;
        return [
          ...list.map(a => (shouldDefault ? { ...a, isDefault: false } : a)),
          { ...input, id: newAddressId(), isDefault: shouldDefault },
        ];
      }),
      updateAddress: (id, input) => setAddresses(list => list.map(a => a.id === id ? { ...a, ...input } : a)),
      removeAddress: (id) => setAddresses(list => {
        const remaining = list.filter(a => a.id !== id);
        if (remaining.some(a => a.isDefault)) return remaining;
        const [first, ...rest] = remaining;
        return first ? [{ ...first, isDefault: true }, ...rest] : [];
      }),
      setDefaultAddress: (id) => setAddresses(list => list.map(a => ({ ...a, isDefault: a.id === id }))),
      saveCurrentAddress: () => {
        const input = addressInputFromDraft(draft);
        setAddresses(list => {
          const match = list.find(a => a.address === input.address && a.city === input.city && a.postal === input.postal && a.country === input.country);
          const others = list.filter(a => a.id !== match?.id).map(a => ({ ...a, isDefault: false }));
          return [...others, { ...input, id: match?.id ?? newAddressId(), isDefault: true }];
        });
      },
    }}>{children}</Context.Provider>
  );
}

export function useCheckout() {
  const value = useContext(Context);
  if (!value) throw new Error("CheckoutProvider required");
  return value;
}
