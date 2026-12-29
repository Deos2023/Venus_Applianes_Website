import { acProducts } from "./ac-selection-data";
import type { ACType, Brand, InverterType } from "./ac-metadata";

export function getAvailableBrands(acType: ACType): Brand[] {
  const availableBrands = acProducts
    .filter((product) => product.type === acType)
    .map((product) => product.brand);

  return [...new Set(availableBrands)];
}

export function getAvailableInverterTypes(acType: ACType, brand: Brand): InverterType[] {
  const availableInverterTypes = acProducts
    .filter((product) => product.type === acType && product.brand === brand)
    .map((product) => product.inverter);

  return [...new Set(availableInverterTypes)];
}

export function getAvailableTonnages(
  acType: ACType,
  brand: Brand,
  inverter: InverterType
): string[] {
  const availableTonnages = acProducts
    .filter(
      (product) =>
        product.type === acType &&
        product.brand === brand &&
        product.inverter === inverter
    )
    .map((product) => product.tonnage);

  return [...new Set(availableTonnages)];
}

export function getAvailableStarRatings(
  acType: ACType,
  brand: Brand,
  inverter: InverterType,
  tonnage: string
): string[] {
  const availableStarRatings = acProducts
    .filter(
      (product) =>
        product.type === acType &&
        product.brand === brand &&
        product.inverter === inverter &&
        product.tonnage === tonnage
    )
    .map((product) => product.starRating)
    .filter((rating) => rating !== "");

  return [...new Set(availableStarRatings)];
}

export function hasStarRatings(
  acType: ACType,
  brand: Brand,
  inverter: InverterType,
  tonnage: string
): boolean {
  const products = acProducts.filter(
    (product) =>
      product.type === acType &&
      product.brand === brand &&
      product.inverter === inverter &&
      product.tonnage === tonnage
  );

  return products.some((product) => product.starRating !== "");
}
