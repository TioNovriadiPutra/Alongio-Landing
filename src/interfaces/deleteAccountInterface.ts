import { PRIVACY_CONTACT_EMAIL } from "./privacyInterface";

export type DeleteMetaPill = {
  id: string;
  label: string;
  isEmphasized?: boolean;
  href?: string;
};

export type DeleteHeroContent = {
  eyebrow: string;
  title: string;
  lead: string;
  metaPills: readonly DeleteMetaPill[];
  stageTitleTablet: string;
  stageBodyTablet: string;
  promisePillDesktop: string;
  promisePillMobile: string;
};

export type DeleteStepItem = {
  id: string;
  badge: string;
  title: string;
  description: string;
  surfaceClass: string;
  cornerClass: string;
};

export type DeleteStepsContent = {
  eyebrow: string;
  heading: string;
  items: readonly DeleteStepItem[];
};

export type DeleteDataColumn = {
  id: "deleted" | "retained";
  title: string;
  surfaceClass: string;
  items: readonly string[];
};

export type DeleteCalloutBlock = {
  title: string;
  body: string;
  surfaceClass: string;
};

export type DeleteSectionItem = {
  id: string;
  number: string;
  heading: string;
  pillSurfaceClass: string;
  paragraph: string;
  bullets?: readonly string[];
  dataColumns?: readonly [DeleteDataColumn, DeleteDataColumn];
  callout?: DeleteCalloutBlock;
};

export type DeleteSidebarContent = {
  requestCard: {
    eyebrow: string;
    title: string;
    toLine: string;
    subjectLine: string;
    bodyLinePrimary: string;
    bodyLineEmailHint: string;
    ctaLabel: string;
    mailtoHref: string;
    footnote: string;
  };
  statusCard: {
    eyebrow: string;
    title: string;
    body: string;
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

export type DeleteClosingContent = {
  heading: string;
  subtitle: string;
  email: string;
  emailCtaLabel: string;
  privacyCtaLabel: string;
  termsCtaLabel: string;
};

const DELETE_EMAIL_SUBJECT = "Delete My Alongio Account";
const DELETE_EMAIL_BODY =
  "Hi Alongio team, please permanently delete my Alongio account and associated personal data.\n\nRegistered email: [your@email.com]";

export const DELETE_REQUEST_MAILTO_HREF = `mailto:${PRIVACY_CONTACT_EMAIL}?subject=${encodeURIComponent(DELETE_EMAIL_SUBJECT)}&body=${encodeURIComponent(DELETE_EMAIL_BODY)}`;

export const DELETE_HERO_CONTENT: DeleteHeroContent = {
  eyebrow: "DATA SAFETY & ACCOUNT",
  title: "Account & Data Deletion",
  lead: "Want to leave Alongio or remove your synced personal data? Follow the simple verified steps below to permanently delete your Alongio account, cloud records, and uploaded photos.",
  metaPills: [
    { id: "app", label: "App: Alongio", isEmphasized: true },
    { id: "timeline", label: "Processed in 7–14 days" },
    {
      id: "contact",
      label: PRIVACY_CONTACT_EMAIL,
      isEmphasized: true,
      href: DELETE_REQUEST_MAILTO_HREF,
    },
  ],
  stageTitleTablet: "Clean, honest exit",
  stageBodyTablet:
    "Email from your registered address, confirm ownership, and we permanently erase your Alongio account & photos.",
  promisePillDesktop:
    "Verified email request  ·  Free  ·  Permanent cloud purge",
  promisePillMobile: "Verified request · Free · Full cloud purge",
};

export const DELETE_STEPS_CONTENT: DeleteStepsContent = {
  eyebrow: "HOW IT WORKS",
  heading: "Three clear steps to close your Alongio account.",
  items: [
    {
      id: "step-1-billing",
      badge: "STEP 01",
      title: "Cancel active store billing first",
      description:
        "If you subscribe to Alongio Plus, cancel auto-renewal in Google Play or Apple App Store first. Deleting your Alongio account does not stop store billing.",
      surfaceClass: "bg-yellow",
      cornerClass:
        "rounded-[24px] rounded-tr-[48px] md:rounded-[28px] md:rounded-tr-[60px] lg:rounded-[32px] lg:rounded-tr-[72px]",
    },
    {
      id: "step-2-email",
      badge: "STEP 02",
      title: "Send your verified request",
      description:
        'Email privacy@alongio.id from the email address registered to your Alongio account with the subject "Delete My Alongio Account".',
      surfaceClass: "bg-pink",
      cornerClass:
        "rounded-[24px] rounded-tr-[48px] md:rounded-[28px] md:rounded-tr-[60px] lg:rounded-[32px] lg:rounded-tr-[32px] lg:rounded-br-[72px]",
    },
    {
      id: "step-3-purge",
      badge: "STEP 03",
      title: "Verified purge within 14 days",
      description:
        "We verify ownership to protect your space from accidental or unauthorized requests, erase your account and cloud photos, and email you once done.",
      surfaceClass: "bg-green",
      cornerClass:
        "rounded-[24px] rounded-tr-[48px] md:rounded-[28px] md:rounded-tr-[60px] lg:rounded-[32px] lg:rounded-tr-[32px] lg:rounded-tl-[72px]",
    },
  ],
};

export const DELETE_SIDEBAR_CONTENT: DeleteSidebarContent = {
  requestCard: {
    eyebrow: "OFFICIAL DELETION REQUEST",
    title: "Send your deletion email",
    toLine: `To: ${PRIVACY_CONTACT_EMAIL}`,
    subjectLine: `Subject: ${DELETE_EMAIL_SUBJECT}`,
    bodyLinePrimary:
      "Hi Alongio team, please permanently delete my Alongio account and associated personal data.",
    bodyLineEmailHint: "Registered email: [your@email.com]",
    ctaLabel: `Email ${PRIVACY_CONTACT_EMAIL}`,
    mailtoHref: DELETE_REQUEST_MAILTO_HREF,
    footnote:
      "Send from the same email linked to your Alongio login so we can verify ownership quickly.",
  },
  statusCard: {
    eyebrow: "IN-APP STATUS",
    title: "Why email instead of an in-app button?",
    body: "In-app self-delete (Profile → Account → Delete account) is currently disabled during pre-launch. Until it launches, this verified web and email request is our active official path.",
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
        id: "terms",
        label: "Terms of Service",
        pathHint: "(/terms)",
        to: "/terms",
      },
    ],
  },
};

export const DELETE_SECTIONS: readonly DeleteSectionItem[] = [
  {
    id: "how-to-request",
    number: "01",
    heading: "How to Request Account Deletion for Alongio",
    pillSurfaceClass: "bg-pink",
    paragraph:
      "You can permanently delete your Alongio account and associated personal data at any time at no cost. Because in-app self-delete (Profile → Account → Delete account) is currently disabled during Android pre-launch, all deletion requests are handled directly through this verified web and email flow.",
    bullets: [
      "Send an email to privacy@alongio.id from the exact email address linked to your Alongio account.",
      'Use the subject line: "Delete My Alongio Account" (or "Delete Specific Alongio Data" if you only want partial removal).',
      "We reply to confirm ownership so nobody else can delete your account without your permission.",
      "Once verified, we permanently erase your account and synced personal data within 7 to 14 days (and always within 30 days). You will receive a final confirmation email once deletion is complete.",
    ],
  },
  {
    id: "data-deleted-vs-retained",
    number: "02",
    heading: "What Data Is Deleted vs. What May Remain",
    pillSurfaceClass: "bg-lavender",
    paragraph:
      "To meet Google Play Data Safety, UU PDP, and GDPR transparency standards, here is the exact breakdown of what is permanently purged and what remains separate:",
    dataColumns: [
      {
        id: "deleted",
        title: "Permanently Deleted",
        surfaceClass: "bg-pink",
        items: [
          "Firebase Auth login account, email & password hash",
          "Profile details, display name, mode & privacy settings",
          "Personal Tiny Planner tasks, routines & check-in history",
          "Personal Heart Diary stories & all Daily Mood Check-Ins",
          "Personal Little Sparks replies, Spark List & usage quotas",
          "Little Updates inbox items & temporary Couple Invite codes",
          "Profile avatar & Heart Diary photos stored in Cloudinary",
        ],
      },
      {
        id: "retained",
        title: "Separate or Briefly Retained",
        surfaceClass: "bg-cream-warm",
        items: [
          "Google Play / Apple App Store billing & tax receipts (held by the store under statutory law)",
          "Encrypted cloud backups that expire automatically on standard rotation cycles (up to 30 days)",
          "Irreversibly anonymized emotional/rhythm patterns and already-trained AI model weights (cannot be linked back to you)",
          "Minimal compliance log proving your deletion request was fulfilled (request date & completion status)",
        ],
      },
    ],
  },
  {
    id: "cancel-plus-first",
    number: "03",
    heading: "Cancel Alongio Plus Before Deleting",
    pillSurfaceClass: "bg-yellow",
    paragraph:
      "Because Alongio Plus subscriptions are billed and controlled exclusively by Google Play or Apple App Store, deleting your Alongio account or uninstalling the app does not automatically cancel an active subscription or free trial.",
    callout: {
      title: "How to cancel store billing first",
      body: "On Android (Google Play): Open Google Play → tap your profile icon → Payments & subscriptions → Subscriptions → select Alongio → Cancel subscription. (On iOS once launched: Settings → Apple ID → Subscriptions → Alongio.)",
      surfaceClass: "bg-yellow",
    },
  },
  {
    id: "shared-couple-space",
    number: "04",
    heading: "What Happens to Your Shared Couple Space",
    pillSurfaceClass: "bg-green",
    paragraph:
      "If your account is currently linked with a partner in Couple Mode when you request deletion:",
    bullets: [
      "Your account is disconnected from the active Couple Space, returning your partner to Personal Mode.",
      "Your Firebase account, personal tasks, private Heart Diary entries, daily mood stamps, solo sparks, and photos uploaded under your user-scoped Cloudinary folder are permanently deleted.",
      "Your partner’s separate account and their own Personal Mode data remain untouched.",
      "Tip: If there are shared memories you or your partner want to keep before disconnecting or deleting, save copies first, since shared Couple Space access ends once disconnected.",
    ],
  },
  {
    id: "delete-specific-data",
    number: "05",
    heading: "Delete Specific Data Without Closing Your Account",
    pillSurfaceClass: "bg-pink",
    paragraph:
      "You do not have to delete your entire Alongio account just to clear specific items or stop AI personalization. Directly inside the Alongio app, you can:",
    bullets: [
      "Delete individual Tiny Planner tasks, recurring routines, Heart Diary entries, or Spark List items anytime.",
      "Remove or replace any Heart Diary photo or profile avatar. Alongio automatically triggers signed cleanup in Cloudinary to erase the previous image.",
      'Turn off "Personalize & improve AI" under Profile → Privacy to opt out of mood and planner personalization without losing your planner or diary.',
      "Disconnect your Couple Space under Us / Couple settings while keeping your Personal Mode account active.",
    ],
  },
];

export const DELETE_CLOSING_CONTENT: DeleteClosingContent = {
  heading: "Need help with your data?",
  subtitle:
    "Email privacy@alongio.id, whether you want a full account purge, a data export, or an AI opt-out.",
  email: PRIVACY_CONTACT_EMAIL,
  emailCtaLabel: `Email ${PRIVACY_CONTACT_EMAIL}`,
  privacyCtaLabel: "Read Privacy Policy →",
  termsCtaLabel: "Terms of Service",
};
