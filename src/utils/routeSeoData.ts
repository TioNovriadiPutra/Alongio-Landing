export const SITE_ORIGIN = "https://alongio.id";

export type PageSeoConfig = {
  title: string;
  description: string;
  path: string;
  ogType?: "website" | "profile";
  ogImage?: string;
  ogImageAlt?: string;
  jsonLd?: Record<string, unknown>;
};

const FOUNDER_SAME_AS = [
  "https://www.linkedin.com/in/tio-novriadi-putra-7293071b0",
  "https://www.instagram.com/tio_novriadi",
  "https://github.com/TioNovriadiPutra",
] as const;

const ORGANIZATION_SCHEMA = {
  "@type": "Organization",
  "@id": `${SITE_ORIGIN}/#organization`,
  name: "Alongio",
  alternateName: "alongio.",
  url: `${SITE_ORIGIN}/`,
  slogan: "Life is better in two.",
  email: "support@alongio.id",
  logo: {
    "@type": "ImageObject",
    url: `${SITE_ORIGIN}/alongio-icon-512.png`,
    width: 512,
    height: 512,
  },
  founder: {
    "@id": `${SITE_ORIGIN}/about#founder`,
  },
  sameAs: FOUNDER_SAME_AS,
};

const WEBSITE_SCHEMA = {
  "@type": "WebSite",
  "@id": `${SITE_ORIGIN}/#website`,
  name: "Alongio",
  url: `${SITE_ORIGIN}/`,
  inLanguage: "en",
  publisher: {
    "@id": `${SITE_ORIGIN}/#organization`,
  },
};

const FOUNDER_SCHEMA = {
  "@type": "Person",
  "@id": `${SITE_ORIGIN}/about#founder`,
  name: "Tio Novriadi Putra",
  url: `${SITE_ORIGIN}/about`,
  image: `${SITE_ORIGIN}/og-about.png`,
  jobTitle: "Founder of Alongio & Frontend Engineer",
  description:
    "Frontend engineer with 3+ years of experience and founder of Alongio, building psychology-aware AI and calm mobile experiences for everyday well-being.",
  worksFor: {
    "@id": `${SITE_ORIGIN}/#organization`,
  },
  knowsAbout: [
    "Frontend Engineering",
    "React",
    "TypeScript",
    "Mobile UX",
    "Health & Psychology AI",
  ],
  sameAs: FOUNDER_SAME_AS,
};

export const HOME_SEO_CONFIG: PageSeoConfig = {
  title: "Alongio — Personal & Couple Planner, Diary & Daily Sparks",
  description:
    "Alongio is a calm personal and couple companion app for shared routines, private mood diaries, and daily sparks. Built by Tio Novriadi Putra.",
  path: "/",
  ogType: "website",
  ogImage: `${SITE_ORIGIN}/og-image.png`,
  ogImageAlt:
    "Alongio app preview showing Tiny Planner, Heart Diary, Little Sparks, and Alongio mascots on a warm cream canvas",
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [
      ORGANIZATION_SCHEMA,
      FOUNDER_SCHEMA,
      WEBSITE_SCHEMA,
      {
        "@type": "MobileApplication",
        "@id": `${SITE_ORIGIN}/#app`,
        name: "Alongio",
        url: `${SITE_ORIGIN}/`,
        image: `${SITE_ORIGIN}/og-image.png`,
        applicationCategory: "LifestyleApplication",
        operatingSystem: "Android",
        description:
          "Personal and couple lifestyle companion app combining Tiny Planner routines, private-by-default Heart Diary mood journaling, and Little Sparks daily prompts with optional gentle AI reflections.",
        featureList: [
          "Personal Mode and Couple Mode with private-by-default boundaries",
          "Tiny Planner daily tasks, shared routines, and Together Growth without streak guilt",
          "Heart Diary private journal, daily mood stamps, and shared photo memories",
          "Little Sparks Daily Spark with Locked Reveal, Pick Together wish jar, and Spark Magic ideas",
        ],
        author: {
          "@id": `${SITE_ORIGIN}/about#founder`,
        },
        publisher: {
          "@id": `${SITE_ORIGIN}/#organization`,
        },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          availability: "https://schema.org/PreOrder",
          description:
            "Free to start with optional Alongio Plus (One Plan for Two).",
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_ORIGIN}/#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "Can I use Alongio without a partner?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Personal Mode gives you the full Tiny Planner, private Heart Diary with daily mood stamps, and solo Little Sparks. If you connect with a partner later, your personal items stay private unless you choose to share them.",
            },
          },
          {
            "@type": "Question",
            name: "How does Alongio’s AI use my moods, and can I turn it off?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Alongio uses your recent moods and week’s pace privately to soften Daily Spark prompts and suggest realistic Spark Magic ideas. Your partner never sees your private moods, and you can turn Spark personalization off anytime in Settings.",
            },
          },
          {
            "@type": "Question",
            name: "Does my partner see my private diary or daily mood?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Never. Your personal diary entries, daily mood check-ins, solo tasks, and personal sparks stay private by default. Your partner only sees items you explicitly mark as Shared.",
            },
          },
          {
            "@type": "Question",
            name: 'How does "One Plan for Two" work on Alongio Plus?',
            acceptedAnswer: {
              "@type": "Answer",
              text: "One Alongio Plus subscription unlocks Plus for both connected partners, so you never have to pay twice. The yearly plan starts with a 7-day free trial, and final pricing follows your local Google Play or App Store billing.",
            },
          },
          {
            "@type": "Question",
            name: "When is Alongio launching on Google Play and iOS?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Android is up first and currently going through Google Play verification. Once Android launches, iOS is next on our roadmap.",
            },
          },
        ],
      },
    ],
  },
};

export const ABOUT_SEO_CONFIG: PageSeoConfig = {
  title: "About Alongio — Tio Novriadi Putra, Founder & Frontend Engineer",
  description:
    "Why Tio Novriadi Putra (frontend engineer with 3+ years of experience) built Alongio for calmer routines, private diaries, and human-first AI.",
  path: "/about",
  ogType: "profile",
  ogImage: `${SITE_ORIGIN}/og-about.png`,
  ogImageAlt:
    "Tio Novriadi Putra — Founder of Alongio & Frontend Engineer portrait and story card",
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [
      ORGANIZATION_SCHEMA,
      WEBSITE_SCHEMA,
      {
        "@type": "ProfilePage",
        "@id": `${SITE_ORIGIN}/about#profile`,
        url: `${SITE_ORIGIN}/about`,
        name: "About Alongio — Built by Tio Novriadi Putra",
        description:
          "Meet Tio Novriadi Putra, frontend engineer (3+ years) and founder of Alongio, building psychology-aware AI and calm mobile apps.",
        mainEntity: FOUNDER_SCHEMA,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_ORIGIN}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "About & Founder",
            item: `${SITE_ORIGIN}/about`,
          },
        ],
      },
    ],
  },
};

export const PRIVACY_SEO_CONFIG: PageSeoConfig = {
  title: "Privacy Policy — Alongio",
  description:
    "Plain-English Privacy Policy for Alongio: how Personal and Couple modes stay separate, opt-in AI controls, data partners, and account deletion.",
  path: "/privacy",
  ogType: "website",
  ogImage: `${SITE_ORIGIN}/og-image.png`,
  ogImageAlt:
    "Alongio app preview showing Tiny Planner, Heart Diary, Little Sparks, and Alongio mascots on a warm cream canvas",
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [
      ORGANIZATION_SCHEMA,
      WEBSITE_SCHEMA,
      {
        "@type": "WebPage",
        "@id": `${SITE_ORIGIN}/privacy#webpage`,
        url: `${SITE_ORIGIN}/privacy`,
        name: "Privacy Policy — Alongio",
        description:
          "Plain-English Privacy Policy for Alongio: how Personal and Couple modes stay separate, opt-in AI controls, data partners, and account deletion.",
        inLanguage: "en",
        dateModified: "2026-12-30",
        isPartOf: {
          "@id": `${SITE_ORIGIN}/#website`,
        },
        publisher: {
          "@id": `${SITE_ORIGIN}/#organization`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_ORIGIN}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Privacy Policy",
            item: `${SITE_ORIGIN}/privacy`,
          },
        ],
      },
    ],
  },
};

export const TERMS_SEO_CONFIG: PageSeoConfig = {
  title: "Terms of Service — Alongio",
  description:
    "Plain-English Terms of Service for Alongio: content ownership, Couple Mode boundaries, Alongio Plus (One Plan for Two) billing, and gentle AI terms.",
  path: "/terms",
  ogType: "website",
  ogImage: `${SITE_ORIGIN}/og-image.png`,
  ogImageAlt:
    "Alongio app preview showing Tiny Planner, Heart Diary, Little Sparks, and Alongio mascots on a warm cream canvas",
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [
      ORGANIZATION_SCHEMA,
      WEBSITE_SCHEMA,
      {
        "@type": "WebPage",
        "@id": `${SITE_ORIGIN}/terms#webpage`,
        url: `${SITE_ORIGIN}/terms`,
        name: "Terms of Service — Alongio",
        description:
          "Plain-English Terms of Service for Alongio: content ownership, Couple Mode boundaries, Alongio Plus (One Plan for Two) billing, and gentle AI terms.",
        inLanguage: "en",
        dateModified: "2026-12-30",
        isPartOf: {
          "@id": `${SITE_ORIGIN}/#website`,
        },
        publisher: {
          "@id": `${SITE_ORIGIN}/#organization`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_ORIGIN}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Terms of Service",
            item: `${SITE_ORIGIN}/terms`,
          },
        ],
      },
    ],
  },
};

export const DELETE_ACCOUNT_SEO_CONFIG: PageSeoConfig = {
  title: "Account & Data Deletion — Alongio",
  description:
    "How to permanently delete your Alongio account, synced Firestore records, and Cloudinary photos, plus what stays separate under Google Play Data Safety.",
  path: "/delete-account",
  ogType: "website",
  ogImage: `${SITE_ORIGIN}/og-image.png`,
  ogImageAlt:
    "Alongio app preview showing Tiny Planner, Heart Diary, Little Sparks, and Alongio mascots on a warm cream canvas",
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [
      ORGANIZATION_SCHEMA,
      WEBSITE_SCHEMA,
      {
        "@type": "WebPage",
        "@id": `${SITE_ORIGIN}/delete-account#webpage`,
        url: `${SITE_ORIGIN}/delete-account`,
        name: "Account & Data Deletion — Alongio",
        description:
          "How to permanently delete your Alongio account, synced Firestore records, and Cloudinary photos, plus what stays separate under Google Play Data Safety.",
        inLanguage: "en",
        dateModified: "2026-12-30",
        isPartOf: {
          "@id": `${SITE_ORIGIN}/#website`,
        },
        publisher: {
          "@id": `${SITE_ORIGIN}/#organization`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_ORIGIN}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Account & Data Deletion",
            item: `${SITE_ORIGIN}/delete-account`,
          },
        ],
      },
    ],
  },
};

// Non-root routes emitted as static per-route HTML during `vite build`.
export const STATIC_SUBROUTE_SEO_CONFIGS: readonly PageSeoConfig[] = [
  ABOUT_SEO_CONFIG,
  PRIVACY_SEO_CONFIG,
  TERMS_SEO_CONFIG,
  DELETE_ACCOUNT_SEO_CONFIG,
];
