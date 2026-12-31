import { useEffect } from "react";
import {
  TermsClosingFooterSection,
  TermsDocumentSection,
  TermsHeroSection,
  TermsSummarySection,
} from "../components/custom";
import { Navbar } from "../components/shared";
import { applyPageSeo, SITE_ORIGIN } from "../utils";

const TERMS_SEO_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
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
};

const TermsOfService = () => {
  useEffect(() => {
    applyPageSeo({
      title: "Terms of Service — Alongio",
      description:
        "Plain-English Terms of Service for Alongio: content ownership, Couple Mode boundaries, Alongio Plus (One Plan for Two) billing, and gentle AI terms.",
      path: "/terms",
      jsonLd: TERMS_SEO_JSON_LD,
    });
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-cream font-body text-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-[60px] -right-[70px] size-[200px] rounded-full bg-green/34 md:-top-[90px] md:-right-[120px] md:size-[300px] lg:-top-[120px] lg:-right-[160px] lg:size-[480px]" />
        <div className="absolute top-[2200px] -left-[90px] size-[180px] rounded-full bg-lavender/32 md:top-[2221px] md:-left-[120px] md:size-[260px] lg:top-[1455px] lg:-left-[180px] lg:size-[420px]" />
        <div className="absolute top-[4443px] -right-[140px] hidden size-[280px] rounded-full bg-yellow/28 md:block lg:top-[2909px] lg:-right-[200px] lg:size-[440px]" />
        <div className="absolute top-[4364px] -left-[170px] hidden size-[420px] rounded-full bg-pink/26 lg:block" />
      </div>

      <Navbar />
      <main
        id="main-content"
        className="relative z-10 w-full px-4 md:px-8 lg:px-[72px]"
      >
        <TermsHeroSection />
        <TermsSummarySection />
        <TermsDocumentSection />
      </main>
      <TermsClosingFooterSection />
    </div>
  );
};

export default TermsOfService;
