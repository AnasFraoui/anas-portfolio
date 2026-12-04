import type { Locale } from "@/i18n/config";

export function formatMonth(value: string, locale: Locale): string {
  const [y, m] = value.split("-").map(Number);
  return new Intl.DateTimeFormat(locale, { month: "short", year: "numeric" }).format(
    new Date(Date.UTC(y, (m ?? 1) - 1, 1)),
  );
}

export function formatDate(value: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}

export function pad(n: number): string {
  return String(n).padStart(2, "0");
}
