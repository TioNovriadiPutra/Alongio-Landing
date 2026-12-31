import type { FooterLinkItem } from "./landingInterface";
import { FOOTER_LINKS } from "./landingInterface";

export type PrivacyMetaPill = {
  id: string;
  label: string;
  isEmphasized?: boolean;
  href?: string;
};

export type PrivacyHeroContent = {
  eyebrow: string;
  title: string;
  lead: string;
  metaPills: readonly PrivacyMetaPill[];
  stageTitleTablet: string;
  stageBodyTablet: string;
  promisePillDesktop: string;
  promisePillMobile: string;
};

export type PrivacyCommitmentCard = {
  id: string;
  number: string;
  title: string;
  description: string;
  surfaceClass: string;
  cornerClass: string;
};

export type PrivacyCommitmentsContent = {
  eyebrow: string;
  heading: string;
  items: readonly PrivacyCommitmentCard[];
};

export type PrivacyBulletItem = {
  id: string;
  lead: string;
  detail: string;
};

export type PrivacyVisibilityColumn = {
  id: "private" | "shared";
  title: string;
  surfaceClass: string;
  items: readonly string[];
};

export type PrivacyPartnerItem = {
  id: string;
  name: string;
  role: string;
};

export type PrivacyCalloutBlock = {
  title: string;
  body: string;
  surfaceClass: string;
  ctaLabel?: string;
  ctaTo?: string;
};

export type PrivacySectionItem = {
  id: string;
  number: string;
  tocLabel: string;
  heading: string;
  pillSurfaceClass: string;
  paragraphs: readonly string[];
  bullets?: readonly PrivacyBulletItem[];
  visibilityColumns?: readonly [PrivacyVisibilityColumn, PrivacyVisibilityColumn];
  partners?: readonly PrivacyPartnerItem[];
  afterParagraph?: string;
  callout?: PrivacyCalloutBlock;
  closingLinksNote?: {
    beforeEmail: string;
    email: string;
    afterEmail: string;
    termsLabel: string;
    betweenLinks: string;
    deletionLabel: string;
    endText: string;
  };
};

export type PrivacySidebarContent = {
  tocEyebrowDesktop: string;
  tocEyebrowCompact: string;
  deletionCard: {
    eyebrow: string;
    title: string;
    description: string;
    ctaLabel: string;
    ctaTo: string;
  };
  relatedCard: {
    eyebrow: string;
    links: readonly {
      id: string;
      label: string;
      pathHint: string;
      to: string;
    }[];
  };
};

export type PrivacyClosingContent = {
  heading: string;
  subtitle: string;
  email: string;
  emailCtaLabel: string;
  deletionCtaLabel: string;
  termsCtaLabel: string;
};

export const PRIVACY_CONTACT_EMAIL = "privacy@alongio.id";

export const PRIVACY_HERO_CONTENT: PrivacyHeroContent = {
  eyebrow: "LEGAL & PRIVACY",
  title: "Privacy Policy",
  lead: "Your personal space stays private by default. Here is a plain-English guide to what Alongio collects, how Personal and Couple modes stay separate, and how opt-in AI personalization and well-being research work.",
  metaPills: [
    { id: "effective", label: "Effective: Dec 30, 2026" },
    { id: "scope", label: "Alongio App & Web" },
    {
      id: "contact",
      label: PRIVACY_CONTACT_EMAIL,
      isEmphasized: true,
      href: `mailto:${PRIVACY_CONTACT_EMAIL}`,
    },
  ],
  stageTitleTablet: "Your space is yours",
  stageBodyTablet:
    "Private by default. Zero ad trackers. Full opt-in control over AI personalization & well-being research.",
  promisePillDesktop:
    "Private by default  ·  Zero ad trackers  ·  Opt-in AI controls",
  promisePillMobile: "Private by default · No ad trackers · Opt-in AI",
};

export const PRIVACY_COMMITMENTS_CONTENT: PrivacyCommitmentsContent = {
  eyebrow: "IN PLAIN ENGLISH",
  heading: "The short version, before the details.",
  items: [
    {
      id: "personal-private",
      number: "01",
      title: "Personal stays private",
      description:
        "Personal tasks, routines, daily mood stamps, private diary entries, and solo sparks stay strictly yours by default.",
      surfaceClass: "bg-lavender",
      cornerClass:
        "rounded-[24px] rounded-tr-[56px] md:rounded-[28px] md:rounded-tr-[64px] lg:rounded-[32px] lg:rounded-tr-[72px]",
    },
    {
      id: "choose-share",
      number: "02",
      title: "You choose what to share",
      description:
        "Connecting with a partner never exposes your private space. Your partner only sees items explicitly marked as Shared.",
      surfaceClass: "bg-green",
      cornerClass:
        "rounded-[24px] rounded-br-[56px] md:rounded-[28px] md:rounded-br-[64px] lg:rounded-[32px] lg:rounded-br-[72px]",
    },
    {
      id: "opt-in-ai",
      number: "03",
      title: "Opt-in AI & well-being research",
      description:
        "Mood and planner patterns power Spark personalization and, only when de-identified and opted in, help improve Alongio’s emotional well-being AI. Opt out anytime.",
      surfaceClass: "bg-yellow",
      cornerClass:
        "rounded-[24px] rounded-tl-[56px] md:rounded-[28px] md:rounded-tl-[64px] lg:rounded-[32px] lg:rounded-tl-[72px]",
    },
    {
      id: "never-sold",
      number: "04",
      title: "Never sold to advertisers",
      description:
        "Zero ad trackers and zero data brokers. Your moods, diary photos, and personal moments are never sold to third-party ad networks.",
      surfaceClass: "bg-pink",
      cornerClass:
        "rounded-[24px] rounded-bl-[56px] md:rounded-[28px] md:rounded-bl-[64px] lg:rounded-[32px] lg:rounded-bl-[72px]",
    },
  ],
};

export const PRIVACY_SIDEBAR_CONTENT: PrivacySidebarContent = {
  tocEyebrowDesktop: "ON THIS PAGE",
  tocEyebrowCompact: "JUMP TO A SECTION",
  deletionCard: {
    eyebrow: "DATA CONTROL",
    title: "Need to delete your account?",
    description:
      "Follow our step-by-step deletion guide or email us directly.",
    ctaLabel: "Account Deletion Guide →",
    ctaTo: "/delete-account",
  },
  relatedCard: {
    eyebrow: "ALSO IN LEGAL",
    links: [
      {
        id: "terms",
        label: "Terms of Service",
        pathHint: "(/terms)",
        to: "/terms",
      },
      {
        id: "delete-account",
        label: "Account Deletion",
        pathHint: "(/delete-account)",
        to: "/delete-account",
      },
    ],
  },
};

export const PRIVACY_SECTIONS: readonly PrivacySectionItem[] = [
  {
    id: "who-we-are",
    number: "01",
    tocLabel: "01 · Who We Are, Scope & Legal Basis",
    heading: "Who We Are, Scope & Legal Basis",
    pillSurfaceClass: "bg-lavender",
    paragraphs: [
      "Alongio is an independent personal and couple lifestyle companion app built to keep daily plans, quiet moods, and small shared moments in one calm place. This Privacy Policy explains what we collect, why we process it, and the choices you control across the Alongio mobile app and website (alongio.id).",
      "We process your data only on clear legal grounds: to deliver the core app services you ask for (contractual necessity), to protect accounts from abuse and keep the app reliable (legitimate interest), to satisfy legal obligations, and—for optional Spark personalization and de-identified emotional well-being AI research—based on your opt-in consent, which you can withdraw anytime.",
    ],
  },
  {
    id: "information-you-provide",
    number: "02",
    tocLabel: "02 · Information You Provide",
    heading: "Information You Provide",
    pillSurfaceClass: "bg-yellow",
    paragraphs: [
      "We collect only the information you actively add to create your account and run the spaces you choose to use inside Alongio:",
    ],
    bullets: [
      {
        id: "account-profile",
        lead: "Account & Profile:",
        detail:
          "Your email address, display name, sign-in credentials (managed via Firebase Authentication; we never see or store your raw password), and optional profile avatar.",
      },
      {
        id: "couple-invites",
        lead: "Couple Invites:",
        detail:
          "When you generate an invite code to connect with a partner, your display name and profile photo are temporarily linked to that invite (which expires automatically) so your partner recognizes who invited them.",
      },
      {
        id: "tiny-planner",
        lead: "Tiny Planner:",
        detail:
          "Tasks, notes, optional dates and times, reminder settings, recurring routine schedules, check-in history, and Together Growth couple milestones.",
      },
      {
        id: "heart-diary",
        lead: "Heart Diary:",
        detail:
          "Diary titles, written stories, daily mood stamps (Soft, Bright, Tender, Heavy, Restless), and photos you choose to attach.",
      },
      {
        id: "little-sparks",
        lead: "Little Sparks:",
        detail:
          "Daily Spark replies, pre-connection locked couple replies, Spark List wish-jar items, warm reactions, Pick Together votes, and optional short text prompts you enter in Spark Magic.",
      },
      {
        id: "support-messages",
        lead: "Support Messages:",
        detail:
          "Any questions, feedback, AI opt-out requests, or account deletion emails you send to privacy@alongio.id.",
      },
    ],
  },
  {
    id: "device-technical-billing",
    number: "03",
    tocLabel: "03 · Device, Technical & Billing Data",
    heading: "Device Permissions, Technical & Billing Data",
    pillSurfaceClass: "bg-green",
    paragraphs: [
      "To keep reminders reliable, deliver bug fixes, prevent abuse, and manage Alongio Plus fairly, the app handles a limited set of device and operational data:",
    ],
    bullets: [
      {
        id: "photo-library",
        lead: "Photo Library Access:",
        detail:
          "Accessed only when you explicitly pick a photo for your profile avatar or a Heart Diary entry. We never scan your photo library in the background.",
      },
      {
        id: "notifications",
        lead: "Notifications & Little Updates:",
        detail:
          "Local scheduled reminder alerts, an in-app Little Updates activity inbox (for shared partner actions and security notices like password changes), and push tokens if remote push notifications are enabled.",
      },
      {
        id: "local-storage",
        lead: "Local Device Storage, Clipboard & PDF Invoices:",
        detail:
          "Basic session state stays on your device (AsyncStorage). Clipboard access is write-only when you tap to copy an invite code. Subscription status and invoice metadata sync with your account, while PDF invoice exports are generated and shared locally on your device.",
      },
      {
        id: "security-rate-limiting",
        lead: "Security Rate Limiting, Quotas & App Updates:",
        detail:
          "Temporary in-memory IP address checks protect password-reset OTP endpoints from abuse. Monthly Spark Magic usage counters enforce fair quotas, basic timezone/region supports daily rollover and local currency previews, and Expo / EAS Updates checks app version and platform to deliver stability fixes.",
      },
      {
        id: "zero-ad-tracking",
        lead: "Zero Ad or Cross-App Tracking:",
        detail:
          "Alongio does not include third-party advertising SDKs, analytics trackers, or cross-app behavioral tracking.",
      },
    ],
  },
  {
    id: "personal-vs-shared",
    number: "04",
    tocLabel: "04 · Personal vs. Shared Mode",
    heading: "Personal vs. Shared Visibility (Couple Mode)",
    pillSurfaceClass: "bg-pink",
    paragraphs: [
      "Alongio separates your solo space from your couple space at the database level. You can use Alongio completely solo without ever linking a partner.",
    ],
    visibilityColumns: [
      {
        id: "private",
        title: "Always Private (Personal Mode)",
        surfaceClass: "bg-lavender",
        items: [
          "Personal tasks & solo recurring routines",
          "Private Heart Diary stories & attached photos",
          "Daily Mood Check-Ins (Soft, Bright, Tender, Heavy, Restless)",
          "Solo Daily Sparks & Personal Spark List items",
        ],
      },
      {
        id: "shared",
        title: "Shared Only When You Choose",
        surfaceClass: "bg-green",
        items: [
          "Tasks & routines explicitly created as Shared",
          "Heart Diary entries you explicitly switch to Shared",
          "Couple Daily Sparks (sealed until both partners reply)",
          "Shared Spark List ideas, reactions & Pick Together votes",
        ],
      },
    ],
    afterParagraph:
      "Connecting with a partner never exposes existing personal entries. If you later disconnect, your private space stays untouched and new activity remains separate.",
  },
  {
    id: "ai-personalization",
    number: "05",
    tocLabel: "05 · AI Personalization & Model Training",
    heading: "AI Personalization & Emotional Well-Being Model Training",
    pillSurfaceClass: "bg-lavender",
    paragraphs: [
      "Alongio uses mood check-ins, daily planner pace, and opt-in Spark signals to deliver warm, relevant reflections today, and to develop dedicated, psychology-informed emotional well-being AI features inside Alongio over time.",
    ],
    bullets: [
      {
        id: "spark-personalization",
        lead: "Daily Spark & Spark Magic Personalization:",
        detail:
          'When "Personalize & improve AI" is turned on in Settings, Alongio reads your recent mood stamps and planner rhythm to match curated Daily Sparks and sends a minimal request (mode, filter chips, lightweight pace hint, and your optional short Spark Magic prompt) to Google Gemini API.',
      },
      {
        id: "model-development",
        lead: "Internal Emotional Well-Being AI Model Development (De-identified & Opt-In):",
        detail:
          "To help Alongio build its own dedicated emotional well-being and reflective AI models that understand emotional patterns more accurately, we may use de-identified emotional signals (such as mood trends, planner pace, and anonymized prompt-response patterns) stripped of your name, email, photos, and direct account identifiers.",
      },
      {
        id: "couple-privacy-boundary",
        lead: "Strict Couple & Privacy Boundary:",
        detail:
          "In Couple Mode, AI features never reveal, quote, or expose one partner’s private diary text or private mood stamps to the other partner. Your photos and direct personal identifiers are never included in AI training datasets, and we never sell data to train outside third-party advertising models.",
      },
      {
        id: "opt-out-control",
        lead: "Full Opt-Out Control:",
        detail:
          'You can turn off "Personalize & improve AI" anytime in Profile → Privacy inside the app, or email privacy@alongio.id to opt out of future de-identified AI research and training datasets without losing core planner or diary access.',
      },
    ],
    callout: {
      title: "Important note: Not a licensed psychologist or medical service",
      body: "Alongio’s reflective AI features are built for everyday emotional awareness, journaling, and couple connection, not clinical therapy, psychological diagnosis, or medical treatment. If you are experiencing a mental health crisis, please reach out to a licensed professional or local emergency support.",
      surfaceClass: "bg-lavender",
    },
  },
  {
    id: "third-party-services",
    number: "06",
    tocLabel: "06 · Third-Party Services & Transfers",
    heading: "Third-Party Infrastructure & International Transfers",
    pillSurfaceClass: "bg-yellow",
    paragraphs: [
      "We rely on a focused set of established infrastructure partners strictly to operate Alongio. We never sell or rent your personal data.",
    ],
    partners: [
      {
        id: "firebase",
        name: "Google Firebase (Authentication & Cloud Firestore)",
        role: "Account sign-in, encrypted real-time sync for tasks, routines, moods, diary text, sparks, Little Updates, and subscription status.",
      },
      {
        id: "cloudinary",
        name: "Cloudinary (Photo & Avatar Media Storage)",
        role: "Hosting profile avatars and Heart Diary photos in user-scoped folders, with signed server-side deletion when you remove or replace an image.",
      },
      {
        id: "gemini",
        name: "Google Gemini API (AI Processing)",
        role: "Processing on-demand Spark Magic ideas, custom questions, and optional micro-reflections using minimal request text and rhythm hints.",
      },
      {
        id: "vercel",
        name: "Vercel (Backend Utility & Email Hosting)",
        role: "Running Alongio’s authenticated backend endpoints for OTP delivery, signed Cloudinary media cleanup, Spark Magic quotas, and Plus sync.",
      },
      {
        id: "resend",
        name: "Resend (Transactional Email)",
        role: "Delivering essential email verification OTPs, password-reset codes, and direct support replies.",
      },
      {
        id: "expo-eas",
        name: "Expo / EAS (Notifications & Over-the-Air App Updates)",
        role: "Supporting local reminder notifications and checking for bug-fix app updates using basic app version and platform metadata.",
      },
      {
        id: "billing-partners",
        name: "Google Play Billing, Apple App Store & Subscription Partners",
        role: 'Processing and verifying Alongio Plus ("One Plan for Two") subscriptions securely (including store billing and subscription management partners such as RevenueCat when enabled). Alongio never receives or stores your card number.',
      },
    ],
    afterParagraph:
      "International Data Transfers: Because our cloud providers operate servers internationally (including in the United States and other regions), your data may be stored and processed outside your country of residence. We use providers that maintain contractual and technical security safeguards aligned with applicable data-protection laws.",
  },
  {
    id: "retention-security",
    number: "07",
    tocLabel: "07 · Retention, Photos & Security",
    heading: "Data Retention, Photo Cleanup & Security",
    pillSurfaceClass: "bg-green",
    paragraphs: [
      "All data travels over encrypted HTTPS/TLS connections. Account records in Cloud Firestore are protected by per-user and couple-scoped security rules, OTP codes are cryptographically hashed and expire automatically, and backend endpoints verify your Firebase authentication token before processing requests.",
      "We keep your account data while your account stays active so your routines, moods, and memories stay synced across devices. When you delete or replace a diary photo or profile avatar, Alongio triggers signed cleanup in Cloudinary to remove the previous image. Deleted accounts are purged from active records promptly, while irreversibly anonymized emotional and rhythm patterns—and already-trained AI model weights derived from them—cannot be linked back to you or removed retroactively.",
    ],
  },
  {
    id: "controls-and-deletion",
    number: "08",
    tocLabel: "08 · Your Controls & Deletion",
    heading: "Your Controls, Rights & Account Deletion",
    pillSurfaceClass: "bg-pink",
    paragraphs: [
      'You stay in charge of your information. Inside the app, you can edit your profile, switch entry visibility between Personal and Shared, turn off notifications, disconnect a partner, or disable "Personalize & improve AI" under Profile → Privacy.',
      "Depending on your region—including under Indonesia’s Personal Data Protection Law (UU PDP), GDPR, and CCPA/CPRA—you have the right to access, correct, export, withdraw consent for AI personalization or de-identified training, permanently delete your personal data, or lodge a complaint with your local data protection authority.",
    ],
    callout: {
      title: "How to delete your account & synced data",
      body: "In-app self-delete is currently disabled during pre-launch. You can request permanent deletion of your account, Firestore records, and Cloudinary photos anytime via our Deletion Guide (/delete-account) or by emailing privacy@alongio.id from your registered email.",
      surfaceClass: "bg-yellow",
      ctaLabel: "View Account Deletion Guide →",
      ctaTo: "/delete-account",
    },
  },
  {
    id: "childrens-privacy",
    number: "09",
    tocLabel: "09 · Children’s Privacy",
    heading: "Children’s Privacy",
    pillSurfaceClass: "bg-lavender",
    paragraphs: [
      "Alongio is intended for users aged 13 and older (or the minimum digital consent age in your country, such as 16 where required by law). We do not knowingly collect personal data from children below that age. If you believe a child created an account, email privacy@alongio.id and we will delete the account and associated data promptly.",
    ],
  },
  {
    id: "policy-updates-contact",
    number: "10",
    tocLabel: "10 · Policy Updates & Contact",
    heading: "Policy Updates & Contact Us",
    pillSurfaceClass: "bg-yellow",
    paragraphs: [
      "As Alongio evolves—for example, when iOS launches, in-app account deletion ships, or dedicated emotional well-being AI features roll out—we may update this Privacy Policy. We will update the Effective Date at the top and notify users in-app or by email before material changes take effect.",
    ],
    closingLinksNote: {
      beforeEmail:
        "For privacy questions, AI data opt-out requests, or account deletion help, email ",
      email: PRIVACY_CONTACT_EMAIL,
      afterEmail: ". You can also review our ",
      termsLabel: "Terms of Service",
      betweenLinks: " and ",
      deletionLabel: "Account & Data Deletion Guide",
      endText: ".",
    },
  },
];

export const PRIVACY_CLOSING_CONTENT: PrivacyClosingContent = {
  heading: "Questions about your privacy?",
  subtitle:
    "Write directly to privacy@alongio.id for data requests, AI opt-out, or account deletion.",
  email: PRIVACY_CONTACT_EMAIL,
  emailCtaLabel: "Email privacy@alongio.id",
  deletionCtaLabel: "Account Deletion Guide →",
  termsCtaLabel: "Terms of Service",
};

export const LEGAL_FOOTER_LINKS: readonly FooterLinkItem[] = [
  {
    id: "home",
    labelDesktop: "Home",
    labelTablet: "Home",
    labelMobile: "Home",
    to: "/",
  },
  ...FOOTER_LINKS,
];
