export type PlusCurrencyCode = "USD" | "IDR";

export type PlusCurrencyOffer = {
  currency: PlusCurrencyCode;
  regionLabel: string;
  freePrice: string;
  yearlyBadge: string;
  yearlyPrice: string;
  yearlyUnit: string;
  yearlyShort: string;
  yearlyPerPersonNote: string;
  monthlyPrice: string;
  monthlyUnit: string;
  sublineDesktop: string;
  sublineMobile: string;
  otherRegionNoteDesktop: string;
  otherRegionNoteTablet: string;
  trialNote: string;
  screenAlt: string;
};

export type PlanFeatureItem = {
  id: string;
  labelDesktop: string;
  labelCompact?: string;
  emphasized?: boolean;
};

export const FREE_SPARK_LIST_CAP = 10;
export const FREE_SPARK_MAGIC_LIMIT = 3;
export const PLUS_SPARK_MAGIC_LIMIT = 40;

export const PLUS_OFFERS: Record<PlusCurrencyCode, PlusCurrencyOffer> = {
  USD: {
    currency: "USD",
    regionLabel: "Global (USD)",
    freePrice: "$0",
    yearlyBadge: "Save 44%",
    yearlyPrice: "$19.99",
    yearlyUnit: "/ year",
    yearlyShort: "$19.99 / yr",
    yearlyPerPersonNote: "~$0.83 / person / month for two",
    monthlyPrice: "$2.99",
    monthlyUnit: "/ month",
    sublineDesktop: "or $2.99/mo  ·  7-day free trial  ·  ~$0.83/person/mo",
    sublineMobile: "or $2.99/mo · IDR Rp 89.000/yr · 7-day free trial",
    otherRegionNoteDesktop:
      "Indonesia: Rp 15.000/mo · Rp 89.000/yr (~Rp 3.700/person/mo)",
    otherRegionNoteTablet: "Indonesia: Rp 15.000/mo · Rp 89.000/yr",
    trialNote: "7-day free trial on Yearly · Local billing via Google Play",
    screenAlt:
      "Alongio Plus paywall screen in USD showing One Plan for Two yearly and monthly options",
  },
  IDR: {
    currency: "IDR",
    regionLabel: "Indonesia (IDR)",
    freePrice: "Rp 0",
    yearlyBadge: "Save 50%",
    yearlyPrice: "Rp 89.000",
    yearlyUnit: "/ year",
    yearlyShort: "Rp 89.000 / yr",
    yearlyPerPersonNote: "~Rp 3.700 / person / month for two",
    monthlyPrice: "Rp 15.000",
    monthlyUnit: "/ month",
    sublineDesktop: "or Rp 15.000/mo  ·  7-day free trial  ·  ~Rp 3.700/person/mo",
    sublineMobile: "or Rp 15.000/mo · USD $19.99/yr · 7-day free trial",
    otherRegionNoteDesktop:
      "Global: $2.99/mo · $19.99/yr (~$0.83/person/mo)",
    otherRegionNoteTablet: "Global: $2.99/mo · $19.99/yr",
    trialNote: "7-day free trial on Yearly · Local billing via Google Play",
    screenAlt:
      "Alongio Plus paywall screen in IDR showing One Plan for Two yearly and monthly options",
  },
};

export const FREE_PLAN_FEATURES: readonly PlanFeatureItem[] = [
  {
    id: "planner",
    labelDesktop: "Tiny Planner & Together Growth",
  },
  {
    id: "diary",
    labelDesktop: "Heart Diary & all 5 Daily Mood Stamps",
  },
  {
    id: "sparks",
    labelDesktop: "Daily Spark & Locked Reveal + 3 Starter Decks",
    labelCompact: "Daily Spark, Locked Reveal & 3 Decks",
  },
  {
    id: "list",
    labelDesktop: "Spark List wish jar (up to 10 active items)",
    labelCompact: "Spark List wish jar (up to 10 items)",
  },
  {
    id: "magic",
    labelDesktop: "Spark Magic AI ideas (3 / month)",
  },
  {
    id: "archive",
    labelDesktop: "14-day Daily Spark archive",
  },
];

export const PLUS_PLAN_FEATURES: readonly PlanFeatureItem[] = [
  {
    id: "both-partners",
    labelDesktop: "Unlocks Plus for both connected partners",
    emphasized: true,
  },
  {
    id: "decks",
    labelDesktop: "All 7 themed Plus decks (Deep Talk, Pillow Talk...)",
  },
  {
    id: "magic-plus",
    labelDesktop: "40 Spark Magic AI ideas & questions / mo",
  },
  {
    id: "reflections",
    labelDesktop: "Warm AI Micro-Reflections after Reveal",
  },
  {
    id: "unlimited",
    labelDesktop: "Unlimited Spark List items & full archive",
    labelCompact: "Unlimited Spark List & full archive",
  },
  {
    id: "wrapped",
    labelDesktop: "Full illustrated Monthly Spark Wrapped",
  },
];
