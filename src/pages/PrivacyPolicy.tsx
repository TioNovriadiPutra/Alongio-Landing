import { useEffect } from "react";
import {
  PrivacyClosingFooterSection,
  PrivacyCommitmentsSection,
  PrivacyDocumentSection,
  PrivacyHeroSection,
} from "../components/custom";
import { Navbar } from "../components/shared";
import { applyPageSeo, SITE_ORIGIN } from "../utils";

const PRIVACY_SEO_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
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
};

const PrivacyPolicy = () => {
  useEffect(() => {
    applyPageSeo({
      title: "Privacy Policy — Alongio",
      description:
        "Plain-English Privacy Policy for Alongio: how Personal and Couple modes stay separate, opt-in AI controls, data partners, and account deletion.",
      path: "/privacy",
      jsonLd: PRIVACY_SEO_JSON_LD,
    });
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-cream font-body text-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-[60px] -right-[70px] size-[200px] rounded-full bg-lavender/38 md:-top-[90px] md:-right-[120px] md:size-[300px] lg:-top-[120px] lg:-right-[160px] lg:size-[480px]" />
        <div className="absolute top-[2200px] -left-[90px] size-[180px] rounded-full bg-yellow/30 md:top-[2369px] md:-left-[120px] md:size-[260px] lg:top-[1612px] lg:-left-[180px] lg:size-[420px]" />
        <div className="absolute top-[4738px] -right-[140px] hidden size-[280px] rounded-full bg-green/28 md:block lg:top-[3224px] lg:-right-[200px] lg:size-[440px]" />
        <div className="absolute top-[4835px] -left-[170px] hidden size-[420px] rounded-full bg-pink/28 lg:block" />
      </div>

      <Navbar />
      <main
        id="main-content"
        className="relative z-10 w-full px-4 md:px-8 lg:px-[72px]"
      >
        <PrivacyHeroSection />
        <PrivacyCommitmentsSection />
        <PrivacyDocumentSection />
      </main>
      <PrivacyClosingFooterSection />
    </div>
  );
};

export default PrivacyPolicy;
