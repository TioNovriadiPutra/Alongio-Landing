import type { PlusCurrencyCode } from "../interfaces";

// Synced with alongio-v1 detectPlusCurrency(): local timezone/locale check without external GeoIP calls.
export const detectPlusCurrency = (): PlusCurrencyCode => {
  try {
    const resolved = Intl.DateTimeFormat().resolvedOptions();
    const locale = (resolved.locale ?? "").toLowerCase();
    const tz = (resolved.timeZone ?? "").toLowerCase();
    if (
      locale.startsWith("id") ||
      locale.endsWith("-id") ||
      tz === "asia/jakarta" ||
      tz === "asia/makassar" ||
      tz === "asia/jayapura"
    ) {
      return "IDR";
    }
  } catch {
    // Fallback to USD when Intl metadata is unavailable.
  }
  return "USD";
};
