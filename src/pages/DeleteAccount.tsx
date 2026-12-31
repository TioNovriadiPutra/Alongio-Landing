import { useEffect } from "react";
import DeleteAccountClosingFooterSection from "../components/custom/DeleteAccountClosingFooterSection";
import DeleteAccountDetailsSection from "../components/custom/DeleteAccountDetailsSection";
import DeleteAccountHeroSection from "../components/custom/DeleteAccountHeroSection";
import DeleteAccountStepsSection from "../components/custom/DeleteAccountStepsSection";
import { Navbar } from "../components/shared";
import { applyPageSeo, DELETE_ACCOUNT_SEO_CONFIG } from "../utils";

const DeleteAccount = () => {
  useEffect(() => {
    applyPageSeo(DELETE_ACCOUNT_SEO_CONFIG);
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
