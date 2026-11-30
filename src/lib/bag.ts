import { products } from "./catalogue";
export interface BagItem {
  id: string;
  quantity: number;
}
export function updateBag(items: BagItem[], id: string, quantity: number): BagItem[] {
  if (!products.some((p) => p.id === id) || !Number.isFinite(quantity)) return items;
  const next = items.filter((p) => p.id !== id);
  return quantity > 0 ? [...next, { id, quantity: Math.floor(quantity) }] : next;
}
export function bagSubtotal(items: BagItem[]) {
  return items.reduce(
    (sum, item) => sum + (products.find((p) => p.id === item.id)?.price ?? 0) * item.quantity,
    0,
  );
}
export function restoreBag(value: unknown): BagItem[] {
  if (!Array.isArray(value)) return [];
  return value.reduce<BagItem[]>((bag, item: unknown) => {
    if (
      typeof item !== "object" ||
      item === null ||
      !("id" in item) ||
      !("quantity" in item) ||
      typeof item.id !== "string" ||
      typeof item.quantity !== "number"
    )
      return bag;
    return updateBag(bag, item.id, item.quantity);
  }, []);
}
