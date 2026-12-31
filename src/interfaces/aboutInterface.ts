import type { FooterLinkItem } from "./landingInterface";
import { FOOTER_LINKS } from "./landingInterface";

export type FounderSocialConfig = {
  linkedinUrl: string;
  instagramUrl: string;
  instagramHandle: string;
};

export type AboutHeroContent = {
  eyebrow: string;
  headlineLines: readonly [string, string, string];
  lead: string;
  linkedinCtaLabel: string;
  instagramCtaLabel: string;
  metaTags: readonly string[];
  founderName: string;
  founderRole: string;
  portraitAlt: string;
};

export type AboutFounderLetterContent = {
  tag: string;
  titleLines: readonly [string, string];
  sideNote: string;
  paragraphs: readonly [string, string, string];
  signatureName: string;
  signatureRole: string;
};

export type AboutPrincipleItem = {
  id: "calm" | "privacy" | "human-ai";
  tag: string;
  titleLines: readonly [string, string];
  body: string;
  surfaceClass: string;
  cornerClass: string;
  spanClass?: string;
  breakAtTablet: boolean;
};

export type AboutPrinciplesContent = {
  eyebrow: string;
  heading: string;
  items: readonly AboutPrincipleItem[];
};

export type AboutSocialCardItem = {
  id: "linkedin" | "instagram";
  tagFull: string;
  tagCompact: string;
  titleLines: readonly [string, string];
  description: string;
  handle: string;
  ctaLabel: string;
  ariaLabel: string;
  href: string;
  surfaceClass: string;
  orbClass: string;
};

export type AboutSocialHubContent = {
  eyebrow: string;
  heading: string;
  subtitle: string;
  cards: readonly AboutSocialCardItem[];
  footnote: string;
};

export type AboutClosingContent = {
  headingLines: readonly [string, string];
  subtitle: string;
  secondaryCtaLabel: string;
};

export const FOUNDER_SOCIAL_CONFIG: FounderSocialConfig = {
  linkedinUrl: "https://www.linkedin.com/in/tio-novriadi-putra-7293071b0",
  instagramUrl: "https://www.instagram.com/tio_novriadi",
  instagramHandle: "@tio_novriadi",
};

export const ABOUT_HERO_CONTENT: AboutHeroContent = {
  eyebrow: "BUILT FROM ONE REAL RELATIONSHIP",
  headlineLines: [
    "I built Alongio because",
    "texting wasn’t enough",
    "for the person I love.",
  ],
  lead: "Hi, I’m Tio Novriadi Putra, a frontend engineer with 3+ years of experience and the founder of Alongio. Between busy workdays, forgotten reminders, unspoken feelings, and calls where we ran out of things to say, I realized love deserves a warmer home than a chat thread.",
  linkedinCtaLabel: "Connect on LinkedIn",
  instagramCtaLabel: "Follow on Instagram",
  metaTags: [
    "Founder of alongio.",
    "Frontend Engineer · 3+ yrs",
    "Health & Psychology AI",
  ],
  founderName: "Tio Novriadi Putra",
  founderRole: "Founder & Frontend Engineer · 3+ yrs",
  portraitAlt:
    "Portrait of Tio Novriadi Putra, founder of Alongio and frontend engineer, smiling with crossed arms in front of soft geometric shapes",
};

export const ABOUT_FOUNDER_LETTER_CONTENT: AboutFounderLetterContent = {
  tag: "THE REAL REASON",
  titleLines: ["Why I actually", "built alongio."],
  sideNote:
    "From buried chat routines and unspoken feelings to calm AI that truly listens.",
  paragraphs: [
    "My partner and I kept losing our shared routines inside endless chat threads. Even after reminding each other, things still slipped. Worse, while I was buried in work, I sometimes had no idea how she was really feeling — and some emotions are simply easier to write than to say out loud. On slow evenings, we’d get stuck picking a date spot or run out of topics mid-call.",
    "So I built Alongio piece by piece for real days like ours. Tiny Planner keeps reminders instant and live between both of us. Heart Diary turns quiet feelings into pages you can write, keep, and gently share so you truly understand each other. Little Sparks brings back effortless date ideas and warm conversation starters whenever the spark feels quiet.",
    "I’ve also long wanted to build AI for human well-being. Alongio’s psychology-aware AI learns softly from your moods and habits so it can listen first, offer gentle guidance, and help you — solo or with your partner — find your footing whenever you hit a slump and don’t know what to do next.",
  ],
  signatureName: "— Tio Novriadi Putra",
  signatureRole:
    "Founder of alongio. · Frontend Engineer (3+ yrs) · Calm AI for everyday well-being",
};

export const ABOUT_PRINCIPLES_CONTENT: AboutPrinciplesContent = {
  eyebrow: "HOW I BUILD",
  heading: "Three quiet promises behind every screen.",
  items: [
    {
      id: "calm",
      tag: "01 · LIVE, NEVER GUILTY",
      titleLines: ["Routines that stick", "without streak stress."],
      body: "No more scrolling back through chats to remember plans. Together Growth celebrates showing up and never drops your level.",
      surfaceClass: "bg-yellow",
      cornerClass:
        "rounded-[28px] rounded-tr-[64px] md:rounded-[32px] md:rounded-tr-[84px] lg:rounded-[36px] lg:rounded-tr-[96px]",
      breakAtTablet: true,
    },
    {
      id: "privacy",
      tag: "02 · SAFE TO FEEL",
      titleLines: ["Private when quiet,", "shared when ready."],
      body: "Some days you need space before talking. Personal diaries and moods stay strictly yours until you choose to share.",
      surfaceClass: "bg-pink",
      cornerClass:
        "rounded-[28px] rounded-br-[64px] md:rounded-[32px] md:rounded-br-[84px] lg:rounded-[36px] lg:rounded-br-[96px]",
      breakAtTablet: true,
    },
    {
      id: "human-ai",
      tag: "03 · HUMAN-FIRST AI",
      titleLines: ["AI that listens", "through a slump."],
      body: "Built around emotional patterns and everyday habits to gently suggest small steps forward — always opt-in, never lecturing.",
      surfaceClass: "bg-green",
      cornerClass:
        "rounded-[28px] rounded-tl-[64px] md:rounded-[32px] md:rounded-tl-[84px] lg:rounded-[36px] lg:rounded-tl-[96px]",
      spanClass: "md:col-span-2 lg:col-span-1",
      breakAtTablet: false,
    },
  ],
};

export const ABOUT_SOCIAL_HUB_CONTENT: AboutSocialHubContent = {
  eyebrow: "FOLLOW TIO NOVRIADI PUTRA",
  heading: "Building Alongio in public — let’s connect.",
  subtitle:
    "Follow my journey building psychology-aware AI, calm mobile craft, and real-life stories behind Alongio.",
  cards: [
    {
      id: "linkedin",
      tagFull: "LINKEDIN · PRODUCT & HEALTH AI",
      tagCompact: "LINKEDIN · PRODUCT AI",
      titleLines: ["Product craft, health-tech AI", "& indie founder notes."],
      description:
        "I write about frontend engineering, building psychology-aware AI for everyday well-being, calmer mobile UX, and shipping Alongio from scratch.",
      handle: "Tio Novriadi Putra",
      ctaLabel: "Connect on LinkedIn",
      ariaLabel: "Connect with Tio Novriadi Putra on LinkedIn (opens in a new tab)",
      href: FOUNDER_SOCIAL_CONFIG.linkedinUrl,
      surfaceClass: "bg-indigo",
      orbClass: "bg-yellow/45 lg:bg-yellow/85",
    },
    {
      id: "instagram",
      tagFull: "INSTAGRAM · BEHIND THE SCENES",
      tagCompact: "INSTAGRAM · BEHIND SCENES",
      titleLines: ["Real stories, mascot motion", "& daily build logs."],
      description:
        "Behind-the-scenes of turning real relationship moments into Alongio — design sketches, animations, and honest founder life before launch.",
      handle: FOUNDER_SOCIAL_CONFIG.instagramHandle,
      ctaLabel: "Follow on Instagram",
      ariaLabel: `Follow ${FOUNDER_SOCIAL_CONFIG.instagramHandle} on Instagram (opens in a new tab)`,
      href: FOUNDER_SOCIAL_CONFIG.instagramUrl,
      surfaceClass: "bg-pink",
      orbClass: "bg-lavender/45 lg:bg-lavender/80",
    },
  ],
  footnote:
    "Always open to conversations about frontend engineering, health & psychology AI, product design, collaborations, or early Alongio feedback.",
};

export const ABOUT_CLOSING_CONTENT: AboutClosingContent = {
  headingLines: ["Ready to step inside", "alongio.?"],
  subtitle:
    "Coming soon to Google Play — explore the full app preview on our home page.",
  secondaryCtaLabel: "← Explore the Home Page",
};

export const ABOUT_FOOTER_LINKS: readonly FooterLinkItem[] = [
  {
    id: "home",
    labelDesktop: "Home",
    labelTablet: "Home",
    labelMobile: "Home",
    to: "/",
  },
  ...FOOTER_LINKS,
];
