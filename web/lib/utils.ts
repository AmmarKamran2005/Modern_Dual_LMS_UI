import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format a number as Pakistani Rupees, e.g. 1250000 -> "₨ 12.5L". */
export function formatPKR(value: number, opts?: { compact?: boolean }): string {
  if (opts?.compact) {
    if (Math.abs(value) >= 10_000_000)
      return `₨ ${(value / 10_000_000).toFixed(2)}Cr`;
    if (Math.abs(value) >= 100_000)
      return `₨ ${(value / 100_000).toFixed(2)}L`;
    if (Math.abs(value) >= 1_000) return `₨ ${(value / 1_000).toFixed(1)}K`;
    return `₨ ${value}`;
  }
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  })
    .format(value)
    .replace("PKR", "₨");
}

/** Compact number formatter, e.g. 12500 -> "12.5K". */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

/** Returns initials from a full name, e.g. "Ali Raza" -> "AR". */
export function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join("");
}

export function formatPercent(value: number, digits = 1): string {
  return `${value.toFixed(digits)}%`;
}
