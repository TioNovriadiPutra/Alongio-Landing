export type NavLinkItem = {
  id: string;
  label: string;
  compactLabel: string;
  href: string;
  isRoute?: boolean;
};

export type HeroModuleTag = {
  id: string;
  label: string;
  symbol: string;
  href: string;
  surfaceClass: string;
};

export type SiteLaunchConfig = {
  googlePlayUrl: string | null;
  navCtaLabelDesktop: string;
  navCtaLabelCompact: string;
  heroBadgeDesktop: string;
  heroBadgeCompact: string;
  heroPrimaryCtaLabel: string;
};

// Single launch-switch config: set googlePlayUrl and swap labels when Google Play goes live.
export const SITE_LAUNCH_CONFIG: SiteLaunchConfig = {
  googlePlayUrl: null,
  navCtaLabelDesktop: "Coming soon · Google Play",
  navCtaLabelCompact: "Google Play",
  heroBadgeDesktop: "Coming soon to Google Play · Solo & Couple App",
  heroBadgeCompact: "Coming soon · Google Play",
  heroPrimaryCtaLabel: "Coming soon on Google Play",
};

export const HOME_NAV_LINKS: readonly NavLinkItem[] = [
  { id: "two-modes", label: "Two Modes", compactLabel: "Modes", href: "#two-modes" },
  { id: "three-spaces", label: "Three Spaces", compactLabel: "Spaces", href: "#three-spaces" },
  { id: "gentle-ai", label: "Gentle AI", compactLabel: "AI", href: "#gentle-ai" },
  { id: "plus", label: "Plus", compactLabel: "Plus", href: "#plus" },
  { id: "faq", label: "FAQ", compactLabel: "FAQ", href: "#faq" },
  { id: "about", label: "About", compactLabel: "About", href: "/about", isRoute: true },
];

export type ModeKey = "personal" | "couple";

export type TwoModesCardItem = {
  id: ModeKey;
  tabLabel: string;
  tabSymbol?: string;
  badgeLabel: string;
  badgeSurfaceClass: string;
  accentSurfaceClass: string;
  phoneSilhouetteClass: string;
  titleLines: readonly [string, string];
  description: string;
  bullets: readonly string[];
  screenAlt: string;
};

export type TwoModesPrivacyNote = {
  title: string;
  descriptionDesktop: string;
  descriptionCompact: string;
};

export type TinyPlannerFeatureItem = {
  number: string;
  titleDesktop: string;
  titleCompact: string;
  description: string;
  desktopBadgeClass: string;
};

export type TogetherGrowthPreview = {
  eyebrow: string;
  summary: string;
  progressPercent: number;
  note: string;
};

export type DiaryVisibilityKey = "personal" | "shared";

export type HeartDiaryMoodStamp = {
  id: string;
  label: string;
  surfaceClass: string;
};

export type SparkDeckChip = {
  id: string;
  label: string;
  surfaceClass: string;
};

export type ThoughtfulAiPillar = {
  id: "reflection" | "mood-care" | "privacy";
  title: string;
  description: string;
  badgeSurfaceClass: string;
};

export type SparkMagicPreset = {
  id: "time" | "energy" | "budget";
  label: string;
  idea: string;
  surfaceClass: string;
};

export const HERO_MODULE_TAGS: readonly HeroModuleTag[] = [
  {
    id: "tiny-planner",
    label: "Tiny Planner",
    symbol: "●",
    href: "#three-spaces",
    surfaceClass: "bg-yellow",
  },
  {
    id: "heart-diary",
    label: "Heart Diary",
    symbol: "●",
    href: "#heart-diary",
    surfaceClass: "bg-pink",
  },
  {
    id: "little-sparks",
    label: "Little Sparks",
    symbol: "●",
    href: "#little-sparks",
    surfaceClass: "bg-green",
  },
  {
    id: "gentle-ai",
    label: "Gentle AI",
    symbol: "✦",
    href: "#gentle-ai",
    surfaceClass: "bg-lavender",
  },
];

export const TWO_MODES_CARDS: readonly TwoModesCardItem[] = [
  {
    id: "personal",
    tabLabel: "Personal Mode",
    badgeLabel: "PERSONAL MODE",
    badgeSurfaceClass: "bg-green",
    accentSurfaceClass: "bg-green/42",
    phoneSilhouetteClass: "bg-green/70 xl:bg-green/75",
    titleLines: ["Little days,", "your way."],
    description:
      "A calm solo space for daily tasks, routines, mood stamps, private diary entries, and me-time wishes.",
    bullets: [
      "Full planner & routines",
      "Private mood check-ins",
      "Solo Daily Spark & wish jar",
    ],
    screenAlt:
      "Alongio Personal Mode home screen displaying daily tasks, private mood check-ins, and personal spaces",
  },
  {
    id: "couple",
    tabLabel: "Couple Mode",
    tabSymbol: "✦",
    badgeLabel: "COUPLE MODE",
    badgeSurfaceClass: "bg-pink",
    accentSurfaceClass: "bg-pink/38",
    phoneSilhouetteClass: "bg-indigo/70 xl:bg-indigo/75",
    titleLines: ["A shared world", "for two."],
    description:
      "Link with a simple invite code to share plans, grow Together Growth, and unlock daily answers together.",
    bullets: [
      "Shared tasks & milestones",
      "Shared Heart Diary album",
      "Locked Reveal & Pick Together",
    ],
    screenAlt:
      "Alongio Couple Mode screen showing paired partner space, shared plans, and invite connection",
  },
];

export const TWO_MODES_PRIVACY_NOTE: TwoModesPrivacyNote = {
  title: "Private by default.",
  descriptionDesktop:
    "Your personal diary, daily moods, and solo tasks stay strictly yours. Partners only see what you explicitly mark Shared.",
  descriptionCompact:
    "Personal diary, moods, and solo tasks stay strictly yours unless you mark them Shared.",
};

export const TINY_PLANNER_FEATURES: readonly TinyPlannerFeatureItem[] = [
  {
    number: "01",
    titleDesktop: "Four calm views for your rhythm",
    titleCompact: "Four calm views for your rhythm",
    description:
      "Switch smoothly between Overview, Daily Agenda, Calendar, and Routines.",
    desktopBadgeClass: "bg-yellow",
  },
  {
    number: "02",
    titleDesktop: "Shared routines: Either or Both partners",
    titleCompact: "Shared routines: Either or Both",
    description:
      'Pick "Either" for chores one handles, or "Both" for habits you do together.',
    desktopBadgeClass: "bg-indigo",
  },
  {
    number: "03",
    titleDesktop: "Together Growth — zero streak guilt",
    titleCompact: "Together Growth — zero guilt",
    description:
      "Finish monthly shared milestones for +1 level. Missed days never drop it.",
    desktopBadgeClass: "bg-green",
  },
];

export const TOGETHER_GROWTH_PREVIEW: TogetherGrowthPreview = {
  eyebrow: "TOGETHER GROWTH · LEVEL 3",
  summary: "14 of 18 shared check-ins",
  progressPercent: 78,
  note: "Missed days never reset your level",
};

export const HEART_DIARY_MOODS: readonly HeartDiaryMoodStamp[] = [
  { id: "soft", label: "Soft", surfaceClass: "bg-lavender" },
  { id: "bright", label: "Bright", surfaceClass: "bg-yellow" },
  { id: "tender", label: "Tender", surfaceClass: "bg-pink" },
  { id: "heavy", label: "Heavy", surfaceClass: "bg-indigo" },
  { id: "restless", label: "Restless", surfaceClass: "bg-green" },
];

export const LITTLE_SPARKS_DECKS: readonly SparkDeckChip[] = [
  { id: "night-call", label: "Night Call", surfaceClass: "bg-lavender" },
  { id: "deep-talk", label: "Deep Talk", surfaceClass: "bg-yellow" },
  { id: "gentle-healing", label: "Gentle Healing", surfaceClass: "bg-pink" },
  { id: "more-decks", label: "+4 more", surfaceClass: "bg-green" },
];

export const THOUGHTFUL_AI_PILLARS: readonly ThoughtfulAiPillar[] = [
  {
    id: "reflection",
    title: "Warm Micro-Reflections, zero lectures",
    description:
      "After a couple spark unlocks, get a gentle 1–2 sentence reflection connecting what you both value — plus a 1-tap way to act on it.",
    badgeSurfaceClass: "bg-yellow",
  },
  {
    id: "mood-care",
    title: "Mood-aware care for heavy weeks",
    description:
      "Busy schedule or heavy days? Prompts and Spark Magic ideas soften automatically toward cozy recharge — and you control the vibe.",
    badgeSurfaceClass: "bg-pink",
  },
  {
    id: "privacy",
    title: "Always opt-in, private moods stay yours",
    description:
      "Private diary pages and daily moods are never revealed to your partner. Toggle Spark personalization off anytime in Settings.",
    badgeSurfaceClass: "bg-green",
  },
];

export const SPARK_MAGIC_PRESETS: readonly SparkMagicPreset[] = [
  {
    id: "time",
    label: "30 min",
    idea: '→  "Phone-free tea & walk"',
    surfaceClass: "bg-yellow",
  },
  {
    id: "energy",
    label: "Low-key",
    idea: '→  "Cozy playlist swap at home"',
    surfaceClass: "bg-lavender",
  },
  {
    id: "budget",
    label: "Free",
    idea: '→  "Golden-hour neighborhood stroll"',
    surfaceClass: "bg-pink",
  },
];
