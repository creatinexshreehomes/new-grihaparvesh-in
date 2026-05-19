import type { Database } from "@/integrations/supabase/types";

export type DBProperty = Database["public"]["Tables"]["properties"]["Row"];
export type DBAgent = Database["public"]["Tables"]["agents"]["Row"];

export const formatINR = (amount: number | null | undefined): string => {
  if (amount == null) return "—";
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)} L`;
  return `₹${amount.toLocaleString("en-IN")}`;
};

export const formatPrice = (p: DBProperty): string => {
  const base = formatINR(p.price);
  if (p.purpose === "rent" || p.purpose === "pg" || p.purpose === "commercial") return `${base}/mo`;
  return base;
};

export const typeLabel = (t: string | null): string => {
  const map: Record<string, string> = {
    flat: "Flat / Apartment",
    house: "Independent House",
    villa: "Villa",
    plot: "Plot / Land",
    shop: "Commercial Shop",
    office: "Office Space",
    pg: "PG / Hostel",
    farm: "Agricultural Land",
  };
  return (t && map[t]) || t || "Property";
};

export const bhkLabel = (p: DBProperty): string => {
  if (p.bhk) return `${p.bhk} BHK`;
  if (p.type === "plot" || p.type === "farm") return "Plot";
  if (p.type === "shop" || p.type === "office") return p.type === "shop" ? "Shop" : "Office";
  return "—";
};

export const floodBadge = (risk: string | null) => {
  if (risk === "high") return { label: "🔴 High Flood Risk", cls: "bg-red-100 text-red-800" };
  if (risk === "medium")
    return { label: "🟡 Moderate Flood Risk", cls: "bg-amber-100 text-amber-900" };
  return { label: "🟢 Flood Safe", cls: "bg-emerald-100 text-emerald-800" };
};

export const cleanPhone = (p: string | null | undefined) => (p || "").replace(/\D/g, "");

export const waLink = (phone: string | null | undefined, msg: string) =>
  `https://wa.me/${cleanPhone(phone)}?text=${encodeURIComponent(msg)}`;
