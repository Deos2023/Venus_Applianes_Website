import { GEYSERS_DATA, type GeyserProduct } from "@/data/geysers-data";
import type { GeyserBrandName, GeyserOrientation } from "./geyser-metadata";

const TYPE_ORDER: GeyserOrientation[] = ["instant", "vertical", "horizontal"];
const STAR_ORDER: GeyserProduct["starRating"][] = ["5★", "4★", "3★", "Instant"];

export function getAvailableGeyserTypes(brand: GeyserBrandName): GeyserOrientation[] {
  const present = new Set(
    GEYSERS_DATA.filter((g) => g.brand === brand).map((g) => g.orientation)
  );
  return TYPE_ORDER.filter((t) => present.has(t));
}

export function getAvailableGeyserStars(
  brand: GeyserBrandName,
  type: GeyserOrientation
): GeyserProduct["starRating"][] {
  const present = new Set(
    GEYSERS_DATA.filter((g) => g.brand === brand && g.orientation === type).map(
      (g) => g.starRating
    )
  );
  return STAR_ORDER.filter((s) => present.has(s));
}

export function getAvailableGeyserCapacities(
  brand: GeyserBrandName,
  type: GeyserOrientation,
  star: GeyserProduct["starRating"]
): string[] {
  const matching = GEYSERS_DATA.filter(
    (g) => g.brand === brand && g.orientation === type && g.starRating === star
  );
  const uniqueCaps = new Map<string, number>();
  for (const g of matching) {
    uniqueCaps.set(g.capacity, g.capacityLiters);
  }
  return [...uniqueCaps.entries()]
    .sort((a, b) => a[1] - b[1])
    .map(([cap]) => cap);
}

export function getFilteredGeysers(
  brand: GeyserBrandName,
  type: GeyserOrientation,
  star: GeyserProduct["starRating"],
  capacity: string
): GeyserProduct[] {
  return GEYSERS_DATA.filter(
    (g) =>
      g.brand === brand &&
      g.orientation === type &&
      g.starRating === star &&
      g.capacity === capacity
  );
}

export function getRecommendedGeysers(
  brand: GeyserBrandName,
  type: GeyserOrientation,
  capacity: string
): GeyserProduct[] {
  const sameTypeAndCap = GEYSERS_DATA.filter(
    (g) => g.brand !== brand && g.orientation === type && g.capacity === capacity
  );
  if (sameTypeAndCap.length > 0) return sameTypeAndCap;

  return GEYSERS_DATA.filter(
    (g) => g.brand !== brand && g.capacity === capacity
  );
}

export function countGeysersForBrandType(
  brand: GeyserBrandName,
  type: GeyserOrientation
): number {
  return GEYSERS_DATA.filter((g) => g.brand === brand && g.orientation === type).length;
}

export function countGeysersForBrandTypeStar(
  brand: GeyserBrandName,
  type: GeyserOrientation,
  star: GeyserProduct["starRating"]
): number {
  return GEYSERS_DATA.filter(
    (g) => g.brand === brand && g.orientation === type && g.starRating === star
  ).length;
}

export function countGeysersForSelection(
  brand: GeyserBrandName,
  type: GeyserOrientation,
  star: GeyserProduct["starRating"],
  capacity: string
): number {
  return getFilteredGeysers(brand, type, star, capacity).length;
}
