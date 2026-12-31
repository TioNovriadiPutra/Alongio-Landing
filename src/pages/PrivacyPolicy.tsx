import { useEffect } from "react";
import PrivacyClosingFooterSection from "../components/custom/PrivacyClosingFooterSection";
import PrivacyCommitmentsSection from "../components/custom/PrivacyCommitmentsSection";
import PrivacyDocumentSection from "../components/custom/PrivacyDocumentSection";
import PrivacyHeroSection from "../components/custom/PrivacyHeroSection";
import { Navbar } from "../components/shared";
import { applyPageSeo, PRIVACY_SEO_CONFIG } from "../utils";

const PrivacyPolicy = () => {
  useEffect(() => {
    applyPageSeo(PRIVACY_SEO_CONFIG);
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
