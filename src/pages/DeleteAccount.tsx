import { useEffect } from "react";
import {
  DeleteAccountClosingFooterSection,
  DeleteAccountDetailsSection,
  DeleteAccountHeroSection,
  DeleteAccountStepsSection,
} from "../components/custom";
import { Navbar } from "../components/shared";
import { applyPageSeo, SITE_ORIGIN } from "../utils";

const DELETE_ACCOUNT_SEO_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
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
};

const DeleteAccount = () => {
  useEffect(() => {
    applyPageSeo({
      title: "Account & Data Deletion — Alongio",
      description:
        "How to permanently delete your Alongio account, synced Firestore records, and Cloudinary photos, plus what stays separate under Google Play Data Safety.",
      path: "/delete-account",
      jsonLd: DELETE_ACCOUNT_SEO_JSON_LD,
    });
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-cream font-body text-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-[60px] -right-[70px] size-[200px] rounded-full bg-pink/30 md:-top-[90px] md:-right-[120px] md:size-[300px] lg:-top-[120px] lg:-right-[160px] lg:size-[480px]" />
        <div className="absolute top-[2000px] -left-[90px] size-[180px] rounded-full bg-lavender/32 md:top-[2118px] md:-left-[120px] md:size-[260px] lg:top-[1155px] lg:-left-[180px] lg:size-[420px]" />
        <div className="absolute top-[2310px] -right-[200px] hidden size-[440px] rounded-full bg-yellow/28 lg:block" />
      </div>

      <Navbar />
      <main
        id="main-content"
        className="relative z-10 w-full px-4 md:px-8 lg:px-[72px]"
      >
        <DeleteAccountHeroSection />
        <DeleteAccountStepsSection />
        <DeleteAccountDetailsSection />
      </main>
      <DeleteAccountClosingFooterSection />
    </div>
  );
};

export default DeleteAccount;
