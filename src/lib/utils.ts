import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCoolingCapacity(value?: string): string {
  const normalizedValue = value?.trim();

  if (!normalizedValue) {
    return "";
  }

  if (/W(?:T)?\s*$/i.test(normalizedValue)) {
    return normalizedValue;
  }

  if (/^\d+(?:\.\d+)?$/.test(normalizedValue)) {
    return `${normalizedValue} W`;
  }

  return normalizedValue;
}
