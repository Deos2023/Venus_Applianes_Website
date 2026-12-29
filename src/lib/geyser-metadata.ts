export type GeyserBrandName = "AO Smith" | "Venus" | "Crompton";
export type GeyserOrientation = "instant" | "vertical" | "horizontal";
export type GeyserStarFilter = "all" | "5★" | "4★" | "3★" | "Instant";
export type GeyserTypeFilter = "all" | GeyserOrientation;

export interface GeyserBrandMeta {
  id: GeyserBrandName;
  name: string;
  tagline: string;
  badge: string;
  logo: string;
  modelCount: number;
  capacityRange: string;
  warrantyHighlight: string;
  accentClass: string;
  badgeClass: string;
}

export interface GeyserTypeMeta {
  id: GeyserOrientation;
  name: string;
  shortName: string;
  badge: string;
  capacityRange: string;
  description: string;
  image: string;
}

export const GEYSER_BRANDS_META: GeyserBrandMeta[] = [
  {
    id: "AO Smith",
    name: "AO Smith",
    tagline: "Blue Diamond Glass-Lined & High-Rise 8 Bar Tanks",
    badge: "Global Leader",
    logo: "/lovable-uploads/geysers/brands/ao-smith.svg",
    modelCount: 17,
    capacityRange: "3L to 25L",
    warrantyHighlight: "Up to 7 Yrs Tank Warranty",
    accentClass: "border-blue-200 hover:border-blue-500",
    badgeClass: "bg-blue-950 text-white",
  },
  {
    id: "Venus",
    name: "Venus",
    tagline: "Porcelain Enamel, Pure Copper & SS304 Tanks",
    badge: "Top Seller",
    logo: "/lovable-uploads/geysers/brands/venus.svg",
    modelCount: 22,
    capacityRange: "3L to 35L",
    warrantyHighlight: "Up to 10 Yrs Copper Tank",
    accentClass: "border-orange-200 hover:border-orange-500",
    badgeClass: "bg-orange-600 text-white",
  },
  {
    id: "Crompton",
    name: "Crompton",
    tagline: "Nano Polybond Anti-Scale & Rapid Heating",
    badge: "Value & Power",
    logo: "/lovable-uploads/geysers/brands/crompton.svg",
    modelCount: 13,
    capacityRange: "3L to 25L",
    warrantyHighlight: "Up to 7 Yrs Tank Warranty",
    accentClass: "border-sky-200 hover:border-sky-500",
    badgeClass: "bg-slate-900 text-white",
  },
];

export const GEYSER_TYPES_META: GeyserTypeMeta[] = [
  {
    id: "instant",
    name: "INSTANT WATER HEATER",
    shortName: "Instant (3000W)",
    badge: "Kitchen & Compact",
    capacityRange: "3 LTR – 5 LTR",
    description: "Rapid 3000W SS304 tank water heaters for kitchens & washbasins",
    image: "/lovable-uploads/geysers/venus-instant-geyser.svg",
  },
  {
    id: "vertical",
    name: "VERTICAL STORAGE GEYSER",
    shortName: "Vertical Storage",
    badge: "5★ BEE Rated",
    capacityRange: "6 LTR – 35 LTR",
    description: "Wall-mounted 5★ energy efficient bathroom geysers up to 8 Bar",
    image: "/lovable-uploads/geysers/venus-vertical-storage-geyser.svg",
  },
  {
    id: "horizontal",
    name: "HORIZONTAL STORAGE GEYSER",
    shortName: "Horizontal / False-Ceiling",
    badge: "Low-Height / Loft",
    capacityRange: "10 LTR – 25 LTR",
    description: "Slim horizontal storage geysers designed for lofts & false ceilings",
    image: "/lovable-uploads/geysers/venus-horizontal-storage-geyser.svg",
  },
];

export const GEYSER_STAR_FILTERS: { id: GeyserStarFilter; label: string }[] = [
  { id: "all", label: "All Ratings" },
  { id: "5★", label: "5★ Star" },
  { id: "4★", label: "4★ Star" },
  { id: "3★", label: "3★ Star" },
  { id: "Instant", label: "Instant (3000W)" },
];

export const GEYSER_CAPACITIES = [
  "All",
  "3 LTR",
  "5 LTR",
  "6 LTR",
  "10 LTR",
  "15 LTR",
  "25 LTR",
  "35 LTR",
] as const;

export const TOTAL_GEYSER_MODELS = GEYSER_BRANDS_META.reduce(
  (sum, b) => sum + b.modelCount,
  0
);

export const getGeyserBrandMeta = (brand: GeyserBrandName) =>
  GEYSER_BRANDS_META.find((b) => b.id === brand);

export const getGeyserTypeMeta = (type: GeyserOrientation) =>
  GEYSER_TYPES_META.find((t) => t.id === type);

export function brandToSlug(brand: GeyserBrandName): string {
  return brand.toLowerCase().replace(/\s+/g, "-");
}

export function slugToBrand(slug?: string): GeyserBrandName | null {
  const norm = decodeURIComponent(slug || "").trim().toLowerCase();
  if (norm === "ao-smith" || norm === "ao smith" || norm === "aosmith") return "AO Smith";
  if (norm === "venus") return "Venus";
  if (norm === "crompton") return "Crompton";
  return null;
}

export function slugToGeyserType(slug?: string): GeyserOrientation | null {
  const norm = decodeURIComponent(slug || "").trim().toLowerCase();
  if (norm === "instant" || norm === "vertical" || norm === "horizontal") return norm;
  return null;
}

export function starToSlug(star: string): string {
  const norm = star.trim().toLowerCase();
  if (norm === "instant") return "instant";
  const match = norm.match(/\d+/);
  return match ? `${match[0]}-star` : norm;
}

export function slugToStar(slug?: string): "5★" | "4★" | "3★" | "Instant" | null {
  const norm = decodeURIComponent(slug || "").trim().toLowerCase();
  if (norm === "instant") return "Instant";
  if (norm === "5-star" || norm === "5★" || norm === "5") return "5★";
  if (norm === "4-star" || norm === "4★" || norm === "4") return "4★";
  if (norm === "3-star" || norm === "3★" || norm === "3") return "3★";
  return null;
}

export function capacityToSlug(capacity: string): string {
  return capacity.trim().toLowerCase().replace(/\s+/g, "-");
}

export function slugToCapacity(slug?: string): string | null {
  const norm = decodeURIComponent(slug || "").trim().toUpperCase().replace(/-/g, " ");
  const found = GEYSER_CAPACITIES.find((c) => c !== "All" && c === norm);
  return found ?? null;
}
