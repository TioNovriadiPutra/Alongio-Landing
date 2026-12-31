export type TermsMetaPill = {
  id: string;
  label: string;
  isEmphasized?: boolean;
  href?: string;
};

export type TermsHeroContent = {
  eyebrow: string;
  title: string;
  lead: string;
  metaPills: readonly TermsMetaPill[];
  stageTitleTablet: string;
  stageBodyTablet: string;
  promisePillDesktop: string;
  promisePillMobile: string;
};

export type TermsSummaryCard = {
  id: string;
  number: string;
  title: string;
  description: string;
  surfaceClass: string;
  cornerClass: string;
};

export type TermsSummaryContent = {
  eyebrow: string;
  heading: string;
  items: readonly TermsSummaryCard[];
};

export type TermsBulletItem = {
  id: string;
  lead?: string;
  detail: string;
};

export type TermsPlanColumn = {
  id: "free" | "plus";
  title: string;
  surfaceClass: string;
  items: readonly string[];
};

export type TermsCalloutBlock = {
  title: string;
  body: string;
  surfaceClass: string;
};

export type TermsSectionItem = {
  id: string;
  number: string;
  tocLabel: string;
  heading: string;
  pillSurfaceClass: string;
  paragraphs: readonly string[];
  planColumns?: readonly [TermsPlanColumn, TermsPlanColumn];
  bullets?: readonly TermsBulletItem[];
  afterParagraph?: string;
  callout?: TermsCalloutBlock;
};

export type TermsSidebarContent = {
  tocEyebrowDesktop: string;
  tocEyebrowCompact: string;
  subscriptionCard: {
    eyebrow: string;
    title: string;
    description: string;
    ctaLabel: string;
    targetSectionId: string;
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

export type TermsClosingContent = {
  heading: string;
  subtitle: string;
  email: string;
  emailCtaLabel: string;
  privacyCtaLabel: string;
  deletionCtaLabel: string;
};

export const SUPPORT_CONTACT_EMAIL = "support@alongio.id";

export const TERMS_HERO_CONTENT: TermsHeroContent = {
  eyebrow: "LEGAL & TERMS",
  title: "Terms of Service",
  lead: 'Plain-English rules for using Alongio, covering your ownership of personal and shared memories, Alongio Plus ("One Plan for Two") billing, and honest boundaries around gentle AI.',
  metaPills: [
    { id: "effective", label: "Effective: Dec 30, 2026" },
    { id: "scope", label: "Alongio App & Web" },
    {
      id: "contact",
      label: SUPPORT_CONTACT_EMAIL,
      isEmphasized: true,
      href: `mailto:${SUPPORT_CONTACT_EMAIL}`,
    },
  ],
  stageTitleTablet: "Simple, honest terms",
  stageBodyTablet:
    "You own your stories. Store-managed Plus billing covers two partners. Gentle AI is never medical advice.",
  promisePillDesktop:
    "You own your content  ·  One Plan for Two  ·  Plain rules",
  promisePillMobile: "Your content · One Plan for Two · Fair terms",
};

export const TERMS_SUMMARY_CONTENT: TermsSummaryContent = {
  eyebrow: "IN PLAIN ENGLISH",
  heading: "The essentials, without the fine-print maze.",
  items: [
    {
      id: "own-memories",
      number: "01",
      title: "You own your memories",
      description:
        "Your tasks, diary entries, moods, photos, and spark replies belong to you. We only hold the limited permission needed to run and sync Alongio.",
      surfaceClass: "bg-yellow",
      cornerClass:
        "rounded-[24px] rounded-tr-[56px] md:rounded-[28px] md:rounded-tr-[64px] lg:rounded-[32px] lg:rounded-tr-[72px]",
    },
    {
      id: "one-plan-billing",
      number: "02",
      title: "One Plan for Two, fair billing",
      description:
        "One Alongio Plus subscription unlocks both connected partners. Official receipts, trials, renewals, and refunds follow Google Play or Apple App Store rules.",
      surfaceClass: "bg-pink",
      cornerClass:
        "rounded-[24px] rounded-br-[56px] md:rounded-[28px] md:rounded-br-[64px] lg:rounded-[32px] lg:rounded-br-[72px]",
    },
    {
      id: "gentle-ai-boundary",
      number: "03",
      title: "Gentle AI, not medical care",
      description:
        "Spark Magic and future emotional well-being AI features support everyday reflection, never licensed psychological therapy, diagnosis, or crisis care.",
      surfaceClass: "bg-lavender",
      cornerClass:
        "rounded-[24px] rounded-tl-[56px] md:rounded-[28px] md:rounded-tl-[64px] lg:rounded-[32px] lg:rounded-tl-[72px]",
    },
    {
      id: "respectful-conduct",
      number: "04",
      title: "Warm, respectful conduct",
      description:
        "Alongio is built for calm daily life and kind connection. Don’t harass others, upload unlawful content, or abuse AI quotas and backend systems.",
      surfaceClass: "bg-green",
      cornerClass:
        "rounded-[24px] rounded-bl-[56px] md:rounded-[28px] md:rounded-bl-[64px] lg:rounded-[32px] lg:rounded-bl-[72px]",
    },
  ],
};

export const TERMS_SIDEBAR_CONTENT: TermsSidebarContent = {
  tocEyebrowDesktop: "ON THIS PAGE",
  tocEyebrowCompact: "JUMP TO A SECTION",
  subscriptionCard: {
    eyebrow: "ALONGIO PLUS",
    title: "Manage or cancel a subscription",
    description:
      "Subscriptions renew and cancel directly inside Google Play or Apple App Store.",
    ctaLabel: "See Plus & Billing (§06)",
    targetSectionId: "alongio-plus-billing",
  },
  relatedCard: {
    eyebrow: "ALSO IN LEGAL",
    links: [
      {
        id: "privacy",
        label: "Privacy Policy",
        pathHint: "(/privacy)",
        to: "/privacy",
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

export const TERMS_SECTIONS: readonly TermsSectionItem[] = [
  {
    id: "acceptance-eligibility",
    number: "01",
    tocLabel: "01 · Acceptance & Eligibility",
    heading: "Acceptance of Terms & Eligibility",
    pillSurfaceClass: "bg-yellow",
    paragraphs: [
      'Welcome to Alongio. These Terms of Service ("Terms") form a legal agreement between you and Alongio governing your access to the Alongio mobile application and website (alongio.id). By creating an account or using Alongio, you agree to these Terms and our Privacy Policy (/privacy). If you do not agree, please do not use the app.',
      "Eligibility: You must be at least 13 years old (or the minimum digital consent age in your country, such as 16 where required by local law) to use Alongio. If you are under 18 or the age of majority where you live, you confirm that a parent or legal guardian has reviewed and agreed to these Terms and any paid subscription.",
    ],
  },
  {
    id: "account-security",
    number: "02",
    tocLabel: "02 · Account & Security",
    heading: "Your Account & Security",
    pillSurfaceClass: "bg-pink",
    paragraphs: [
      "To use Alongio, you register with an accurate email address verified through a one-time code and choose a secure password. Each account is intended for one individual. Do not share your login credentials with others or impersonate another person.",
      "You are responsible for keeping your device and password secure and for activity that occurs under your account. If you believe someone accessed your account without permission, change your password immediately and email support@alongio.id.",
    ],
  },
  {
    id: "personal-couple-mode",
    number: "03",
    tocLabel: "03 · Personal & Couple Mode",
    heading: "Personal Mode, Couple Mode & Shared Spaces",
    pillSurfaceClass: "bg-green",
    paragraphs: [
      "Alongio works fully as a solo companion in Personal Mode, and lets you optionally pair with one partner at a time in Couple Mode using a temporary 6-character invite code.",
    ],
    bullets: [
      {
        id: "explicit-sharing",
        lead: "Explicit Sharing:",
        detail:
          "Personal tasks, private Heart Diary entries, daily mood stamps, and solo sparks remain private by default. When you explicitly create or move an item into Shared visibility, your connected partner can view, complete, react to, or vote on it.",
      },
      {
        id: "partner-responsibility",
        lead: "Partner Responsibility:",
        detail:
          "Only share stories, photos, and plans you are comfortable showing your partner. Alongio is not responsible for how a partner you voluntarily connected with uses information you chose to share.",
      },
      {
        id: "disconnecting-shared-data",
        lead: "Disconnecting & Shared Data Access:",
        detail:
          "Either partner may disconnect the Couple Space at any time in Settings. Disconnecting returns both accounts to Personal Mode and ends active access to the shared Couple Space. Shared tasks, routines, shared diary memories, shared sparks, and Together Growth progress are not automatically copied to Personal Mode, so save anything important before disconnecting.",
      },
      {
        id: "together-growth",
        lead: "Together Growth Milestones:",
        detail:
          "Couple levels and monthly consistency achievements exist solely for in-app encouragement. They carry no monetary value and cannot be transferred, sold, or redeemed for cash.",
      },
    ],
  },
  {
    id: "content-license",
    number: "04",
    tocLabel: "04 · Your Content & License",
    heading: "Your Content & Limited License to Alongio",
    pillSurfaceClass: "bg-lavender",
    paragraphs: [
      "You keep full ownership of everything you write, plan, or upload in Alongio, including tasks, routines, diary stories, mood stamps, photos, and Spark replies.",
      "To operate the service, you grant Alongio a limited, non-exclusive, revocable license to host, store, resize, back up, and sync your content across your devices (and to your connected partner for explicitly Shared items), generate local PDF invoice summaries, and run features you use. This includes opt-in Spark personalization and, only when opted in and de-identified as detailed in our Privacy Policy, improving Alongio’s internal emotional well-being AI.",
      "You confirm that you own or have permission to upload any photos or text you submit, and that your content does not violate anyone else’s copyright, privacy, or legal rights.",
    ],
  },
  {
    id: "acceptable-use",
    number: "05",
    tocLabel: "05 · Acceptable Use & Fair Quotas",
    heading: "Acceptable Use & Fair Limits",
    pillSurfaceClass: "bg-yellow",
    paragraphs: [
      "Alongio is designed to be a calm, trustworthy space. When using the app or website, you agree not to:",
    ],
    bullets: [
      {
        id: "harmful-content",
        detail:
          "Upload or share illegal, abusive, harassing, threatening, sexually explicit, hateful, or harmful content.",
      },
      {
        id: "bypass-quotas",
        detail:
          "Attempt to bypass Spark Magic topic safeguards, monthly fair-use quotas, burst rate limits, or subscription checks, or use Spark Magic for off-topic automated tasks such as bulk scraping, spam, coding, or prompt injection.",
      },
      {
        id: "probe-backend",
        detail:
          "Reverse-engineer, probe, overload, or interfere with Alongio’s backend APIs, Firestore security rules, or Cloudinary media endpoints.",
      },
      {
        id: "automated-bots",
        detail:
          "Use automated bots or scripts to create accounts, generate invite codes, or extract prompt decks and app assets.",
      },
    ],
    afterParagraph:
      "Fair-Use Capacity: To keep Spark Magic responsive for everyone, AI requests are subject to per-user monthly quotas, short-window burst rate limits, and daily global capacity caps. When AI capacity is temporarily busy, Alongio may pause live generation or display curated fallback ideas. We may throttle, suspend, or terminate accounts that break these rules.",
  },
  {
    id: "alongio-plus-billing",
    number: "06",
    tocLabel: "06 · Alongio Plus & Billing",
    heading: 'Alongio Plus ("One Plan for Two"), Trials & Billing',
    pillSurfaceClass: "bg-pink",
    paragraphs: [
      "Alongio’s daily essentials stay free forever. Upgrading to Alongio Plus unlocks extended features for both connected partners under a single subscription.",
    ],
    planColumns: [
      {
        id: "free",
        title: "Free Forever Essentials",
        surfaceClass: "bg-cream-warm",
        items: [
          "Tiny Planner, routines & Together Growth",
          "Heart Diary, 5 daily mood stamps & photos",
          "Daily Spark + Locked Reveal + 3 Starter Decks",
          "Up to 10 active Spark List items & 3 Spark Magic / mo",
        ],
      },
      {
        id: "plus",
        title: "Alongio Plus — One Plan for Two",
        surfaceClass: "bg-yellow",
        items: [
          "1 subscription unlocks both connected partners",
          "All 7 Themed Card Decks + Full Spark Archive",
          "40 Spark Magic AI / mo, Micro-Reflections & Wrapped",
          "Indicative launch: $2.99/mo · $19.99/yr (Rp 15k / Rp 89k)",
        ],
      },
    ],
    bullets: [
      {
        id: "store-billing",
        lead: "Store Billing & Local Pricing:",
        detail:
          "Final prices depend on your local Google Play or Apple App Store region and applicable taxes. Payments are processed solely through Google Play Billing or Apple App Store (and verified via subscription partners such as RevenueCat when enabled); Alongio never stores your card details.",
      },
      {
        id: "pdf-invoices",
        lead: "In-App PDF Invoice Summaries:",
        detail:
          "Printable or shareable PDF invoices generated inside Alongio are convenience summaries for your records. Official payment receipts and tax invoices are issued directly by Google Play or Apple App Store.",
      },
      {
        id: "double-billing",
        lead: "Double-Billing Protection & Disconnects:",
        detail:
          "While connected in Couple Mode, one active Plus plan covers both partners so neither is accidentally billed twice. If you disconnect, Plus remains attached to the original subscribing account.",
      },
      {
        id: "trials-renewals",
        lead: "Free Trials, Auto-Renewal & Refunds:",
        detail:
          "Yearly plans may include a 7-day introductory free trial for eligible new subscribers. Subscriptions renew automatically unless canceled at least 24 hours before the current trial or billing period ends inside your Google Play or App Store settings. Refunds follow Google Play or Apple App Store refund policies, and we will give advance notice before changing prices for existing subscribers.",
      },
    ],
  },
  {
    id: "ai-disclaimer",
    number: "07",
    tocLabel: "07 · AI & Non-Medical Disclaimer",
    heading: "AI Features & Non-Medical Disclaimer",
    pillSurfaceClass: "bg-green",
    paragraphs: [
      "Alongio offers focused AI features, including Spark Magic ideas, custom questions, warm micro-reflections, Monthly Spark Wrapped, and future emotional well-being companion tools. Because AI outputs are generated automatically (or fall back to curated ideas during high demand), they may occasionally be imperfect or not fit your exact situation. Always use your own judgment before acting on any suggestion.",
    ],
    callout: {
      title: "Not a licensed psychologist, therapist, or medical service",
      body: "Alongio is a personal and couple lifestyle companion, never a medical device, clinical psychotherapy tool, or emergency crisis hotline. Nothing in Alongio constitutes psychological, medical, legal, or financial advice. If you are experiencing severe distress or an emergency, please contact a licensed professional or local emergency services immediately.",
      surfaceClass: "bg-lavender",
    },
  },
  {
    id: "intellectual-property",
    number: "08",
    tocLabel: "08 · Intellectual Property",
    heading: "Intellectual Property & Brand Assets",
    pillSurfaceClass: "bg-lavender",
    paragraphs: [
      'All rights in the Alongio application, website, wordmark ("alongio."), visual design system, geometric mascots, Lottie animations, curated Spark prompt decks, and software belong exclusively to Alongio and its founder, protected by copyright and intellectual property laws.',
      "Subject to these Terms, we grant you a personal, non-exclusive, non-transferable, revocable license to install and use Alongio for personal, non-commercial purposes. You may not copy, resell, redistribute, or use Alongio’s mascots, prompt banks, or interface designs commercially without prior written permission.",
    ],
  },
  {
    id: "disclaimers-liability",
    number: "09",
    tocLabel: "09 · Disclaimers & Liability",
    heading: "Disclaimers, Reminders, Pre-Launch & Liability",
    pillSurfaceClass: "bg-yellow",
    paragraphs: [
      'As-Is Service & Best-Effort Reminders: Alongio is provided on an "as is" and "as available" basis. Tiny Planner reminders and Little Updates alerts operate on a best-effort basis and depend on device battery, OS permissions, and network availability. Do not rely on Alongio for life-critical, medical, medication, safety, or legally binding deadlines.',
      "Pre-Launch & Service Updates: During pre-launch or closed testing phases, test features, trial quotas, or sandbox records may be adjusted or reset prior to public release. We may also update, improve, or retire features over time and will give reasonable notice before material changes affecting active paid plans.",
      "Limitation of Liability: To the maximum extent permitted by applicable law, Alongio is not liable for indirect, incidental, special, consequential, or relationship/emotional damages arising from your use of the app or third-party outages (such as Firebase, Cloudinary, Google Gemini, or mobile OS services). Where liability cannot be excluded, Alongio’s total aggregate liability is capped at the amount you paid to Alongio in the 12 months preceding the claim (or USD $10 / IDR 150.000 for Free tier users), without limiting non-waivable local consumer rights.",
    ],
  },
  {
    id: "store-terms-law-contact",
    number: "10",
    tocLabel: "10 · Store Terms, Law & Contact",
    heading: "Termination, App Store Terms, Law & Contact",
    pillSurfaceClass: "bg-pink",
    paragraphs: [
      "Ending Your Account: You may stop using Alongio anytime and request permanent deletion of your account and synced data via our Account & Data Deletion Guide (/delete-account) or by emailing support@alongio.id. Uninstalling the app or deleting your Alongio account does not automatically cancel a store-managed subscription—always cancel directly in Google Play or Apple App Store settings.",
      "Google Play & Apple App Store Notice: These Terms are solely between you and Alongio, not Google LLC or Apple Inc. Neither Google nor Apple is responsible for the Alongio app, its content, maintenance, or support, and your download and use of Alongio remain subject to the applicable Google Play Terms of Service or Apple Media Services Terms.",
      "Governing Law & Updates: These Terms are governed by the laws of the Republic of Indonesia, without limiting mandatory consumer protection laws where you live. Before starting formal legal action, please email support@alongio.id so we can resolve the issue warmly and directly. When we update these Terms, we will revise the Effective Date above and notify users in-app or by email before material changes take effect.",
    ],
  },
];

export const TERMS_CLOSING_CONTENT: TermsClosingContent = {
  heading: "Questions about these terms?",
  subtitle:
    "Write to support@alongio.id, whether it’s about Alongio Plus, Couple Mode, or your account.",
  email: SUPPORT_CONTACT_EMAIL,
  emailCtaLabel: "Email support@alongio.id",
  privacyCtaLabel: "Read Privacy Policy →",
  deletionCtaLabel: "Account Deletion",
};
