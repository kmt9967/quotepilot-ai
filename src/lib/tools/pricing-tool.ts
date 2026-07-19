import { serviceCatalog } from "@/lib/service-catalog";

export interface QuoteBreakdown { packageId: string; packageName: string; items: { label: string; price: number }[]; subtotal: number; discount: number; tax: number; totalPrice: number; deliveryWeeks: number; }
export interface PricingAdjustments { discountPercent?: number; taxPercent?: number; }
export function calculatePrice(packageId: string, addOnIds: string[] = [], adjustments: PricingAdjustments = {}): QuoteBreakdown {
  const selected = serviceCatalog.find((item) => item.packageId === packageId);
  if (!selected) throw new Error("Unknown service package selected.");
  const uniqueIds = [...new Set(addOnIds)];
  const selectedAddOns = uniqueIds.map((id) => { const addOn = selected.optionalAddOns.find((item) => item.id === id); if (!addOn) throw new Error(`Unknown add-on for package: ${id}`); return addOn; });
  const discountPercent = adjustments.discountPercent ?? 0; const taxPercent = adjustments.taxPercent ?? 0;
  if (discountPercent < 0 || discountPercent > 100 || taxPercent < 0 || taxPercent > 100) throw new Error("Tax and discount percentages must be between 0 and 100.");
  const items = [{ label: selected.name, price: selected.basePrice }, ...selectedAddOns.map(({ name, price }) => ({ label: name, price }))];
  const subtotal = items.reduce((sum, item) => sum + item.price, 0); const discount = Math.round(subtotal * discountPercent / 100); const tax = Math.round((subtotal - discount) * taxPercent / 100); const totalPrice = subtotal - discount + tax;
  return { packageId, packageName: selected.name, items, subtotal, discount, tax, totalPrice, deliveryWeeks: selected.deliveryWeeks };
}
