import { bagSubtotal, type BagItem } from "./bag";
export const shippingMethods = [
  { id: "standard", name: "Standard Delivery", estimate: "5–7 business days", price: 8, minDays: 5, maxDays: 7, description: "Tracked delivery to your door." },
  { id: "express", name: "Express Delivery", estimate: "2–3 business days", price: 18, minDays: 2, maxDays: 3, description: "A little sooner, with full tracking." },
  { id: "premium", name: "Premium Delivery", estimate: "1–2 business days", price: 30, minDays: 1, maxDays: 2, description: "Priority handling and delivery." },
] as const;
export type ShippingId = typeof shippingMethods[number]["id"];
export interface CheckoutDraft {
  email: string; firstName: string; lastName: string; phone: string;
  country: string; company: string; address: string; address2: string;
  city: string; region: string; postal: string; instructions: string;
  shipping: ShippingId; payment: "card" | "paypal"; differentBilling: boolean;
  billingAddress: string; billingCity: string; billingPostal: string; promo: string;
}
export const emptyDraft: CheckoutDraft = {
  email: "", firstName: "", lastName: "", phone: "", country: "United States",
  company: "", address: "", address2: "", city: "", region: "", postal: "", instructions: "",
  shipping: "standard", payment: "card", differentBilling: false,
  billingAddress: "", billingCity: "", billingPostal: "", promo: "",
};
export const demoProfile = { firstName: "Amara", lastName: "Williams", username: "amara", email: "amara@example.com", phone: "+1 202 555 0147" };
export const demoAddress = { country: "United States", address: "24 Willow Street", address2: "", city: "New York", region: "NY", postal: "10001", company: "", instructions: "" };
export const countries = ["United States", "United Kingdom", "Netherlands", "France", "Nigeria", "Ghana", "Côte d’Ivoire", "Benin", "Togo"] as const;
export type AddressInput = {
  label: string; company: string; address: string; address2: string;
  city: string; region: string; postal: string; country: string; instructions: string;
};
export interface SavedAddress extends AddressInput { id: string; isDefault: boolean; }
export const emptyAddress: AddressInput = {
  label: "", company: "", address: "", address2: "", city: "", region: "", postal: "", country: "United States", instructions: "",
};
export function addressToDraftFields(a: AddressInput): Partial<CheckoutDraft> {
  return { company: a.company, address: a.address, address2: a.address2, city: a.city, region: a.region, postal: a.postal, country: a.country, instructions: a.instructions };
}
export function addressInputFromDraft(d: CheckoutDraft): AddressInput {
  return { label: "Delivery address", company: d.company, address: d.address, address2: d.address2, city: d.city, region: d.region, postal: d.postal, country: d.country, instructions: d.instructions };
}
export function checkoutTotals(items: BagItem[], draft: CheckoutDraft) {
  const subtotal = bagSubtotal(items);
  const shipping = items.length ? (shippingMethods.find(m => m.id === draft.shipping)?.price ?? 8) : 0;
  // No unverified tax rate or invented promotion is applied.
  return { subtotal, shipping, discount: 0, tax: 0, total: subtotal + shipping };
}
export function validateStep(step: string, d: CheckoutDraft): string | null {
  if (["information", "review"].includes(step)) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return "Enter a valid email address.";
    if (!d.firstName.trim() || !d.lastName.trim() || !d.phone.trim()) return "Complete your name and phone number.";
  }
  if (["delivery", "review"].includes(step)) {
    if (!d.country || !d.address.trim() || !d.city.trim() || !d.region.trim()) return "Complete your delivery address.";
    if (["United States", "United Kingdom", "Netherlands", "France"].includes(d.country) && !d.postal.trim()) return "Enter a postal code.";
  }
  if (["payment", "review"].includes(step) && d.differentBilling && (!d.billingAddress.trim() || !d.billingCity.trim() || !d.billingPostal.trim())) return "Complete your billing address.";
  return null;
}
export function passwordScore(password: string) {
  return [password.length >= 8, /[A-Z]/.test(password), /[a-z]/.test(password), /[0-9]/.test(password), /[^a-zA-Z0-9]/.test(password)].filter(Boolean).length;
}
export interface DemoOrder {
  id: string; date: string; items: BagItem[]; draft: CheckoutDraft;
  totals: ReturnType<typeof checkoutTotals>;
}
export function getOrderById(orders: DemoOrder[], id?: string): DemoOrder | undefined {
  return id ? orders.find((order) => order.id === id) : orders[0];
}
function addBusinessDays(start: Date, days: number): Date {
  const date = new Date(start);
  let added = 0;
  while (added < days) {
    date.setDate(date.getDate() + 1);
    const day = date.getDay();
    if (day !== 0 && day !== 6) added += 1;
  }
  return date;
}
export function estimatedDelivery(shipment?: string): { from: Date; to: Date } {
  const method = shippingMethods.find((m) => m.id === shipment) ?? shippingMethods[0];
  const start = new Date();
  return { from: addBusinessDays(start, method.minDays), to: addBusinessDays(start, method.maxDays) };
}