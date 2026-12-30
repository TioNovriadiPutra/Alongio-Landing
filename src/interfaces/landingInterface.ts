export type NavLinkItem = {
  id: string;
  label: string;
  compactLabel: string;
  href: string;
  isRoute?: boolean;
};

export type SiteLaunchConfig = {
  googlePlayUrl: string | null;
  navCtaLabelDesktop: string;
  navCtaLabelCompact: string;
};

// Single launch-switch config: set googlePlayUrl and swap labels when Google Play goes live.
export const SITE_LAUNCH_CONFIG: SiteLaunchConfig = {
  googlePlayUrl: null,
  navCtaLabelDesktop: "Coming soon · Google Play",
  navCtaLabelCompact: "Google Play",
};

export const HOME_NAV_LINKS: readonly NavLinkItem[] = [
  { id: "two-modes", label: "Two Modes", compactLabel: "Modes", href: "#two-modes" },
  { id: "three-spaces", label: "Three Spaces", compactLabel: "Spaces", href: "#three-spaces" },
  { id: "gentle-ai", label: "Gentle AI", compactLabel: "AI", href: "#gentle-ai" },
  { id: "plus", label: "Plus", compactLabel: "Plus", href: "#plus" },
  { id: "faq", label: "FAQ", compactLabel: "FAQ", href: "#faq" },
  { id: "about", label: "About", compactLabel: "About", href: "/about", isRoute: true },
];
