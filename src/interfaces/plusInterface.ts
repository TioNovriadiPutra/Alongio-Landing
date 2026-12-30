export type PlusCurrencyCode = "USD" | "IDR";

export type PlusCurrencyOffer = {
  currency: PlusCurrencyCode;
  regionLabel: string;
  yearlyBadge: string;
  yearlyPrice: string;
  yearlyUnit: string;
  yearlyPerPersonNote: string;
  monthlyPrice: string;
  monthlyUnit: string;
  trialNote: string;
};

export const FREE_SPARK_LIST_CAP = 10;
export const FREE_SPARK_MAGIC_LIMIT = 3;
export const PLUS_SPARK_MAGIC_LIMIT = 40;

export const PLUS_OFFERS: Record<PlusCurrencyCode, PlusCurrencyOffer> = {
  USD: {
    currency: "USD",
    regionLabel: "Global (USD)",
    yearlyBadge: "Save 44%",
    yearlyPrice: "$19.99",
    yearlyUnit: "/ year",
    yearlyPerPersonNote: "~$0.83 / person / month for two",
    monthlyPrice: "$2.99",
    monthlyUnit: "/ month",
    trialNote: "7-day free trial on Yearly · Local billing via Google Play",
  },
  IDR: {
    currency: "IDR",
    regionLabel: "Indonesia (IDR)",
    yearlyBadge: "Save 50%",
    yearlyPrice: "Rp 89.000",
    yearlyUnit: "/ year",
    yearlyPerPersonNote: "~Rp 3.700 / person / month for two",
    monthlyPrice: "Rp 15.000",
    monthlyUnit: "/ month",
    trialNote: "7-day free trial on Yearly · Local billing via Google Play",
  },
};
