import { useEffect } from "react";
import AboutClosingFooterSection from "../components/custom/AboutClosingFooterSection";
import AboutFounderLetterSection from "../components/custom/AboutFounderLetterSection";
import AboutHeroSection from "../components/custom/AboutHeroSection";
import AboutPrinciplesSection from "../components/custom/AboutPrinciplesSection";
import AboutSocialHubSection from "../components/custom/AboutSocialHubSection";
import { Navbar } from "../components/shared";
import { ABOUT_SEO_CONFIG, applyPageSeo } from "../utils";

const About = () => {
  useEffect(() => {
    applyPageSeo(ABOUT_SEO_CONFIG);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-cream font-body text-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-20 -right-20 size-[240px] rounded-full bg-lavender/40 md:-top-[120px] md:-right-[132px] md:size-[360px] md:bg-lavender/42 lg:-top-[140px] lg:-right-[180px] lg:size-[520px] lg:bg-lavender/45 2xl:size-[620px]" />
        <div className="absolute top-[1214px] -left-[90px] size-[220px] rounded-full bg-yellow/22 md:top-[1037px] md:-left-[140px] md:size-[340px] lg:top-[920px] lg:-left-[200px] lg:size-[480px] lg:bg-yellow/24 2xl:top-[880px] 2xl:-left-[180px] 2xl:size-[560px]" />
        <div className="absolute top-[2630px] -right-[60px] size-[220px] rounded-full bg-pink/20 md:top-[2160px] md:-right-[132px] md:size-[360px] lg:top-[1780px] lg:-right-[200px] lg:size-[500px] 2xl:top-[1740px] 2xl:-right-[180px] 2xl:size-[600px]" />
        <div className="absolute top-[3946px] -left-[90px] size-[220px] rounded-full bg-green/22 md:top-[3284px] md:-left-[130px] md:size-[340px] lg:top-[2700px] lg:-left-[190px] lg:size-[480px] 2xl:top-[2660px] 2xl:-left-[170px] 2xl:size-[560px]" />
      </div>

      <Navbar />
      <main id="main-content" className="relative z-10 w-full px-4 md:px-8 lg:px-[72px]">
        <AboutHeroSection />
        <AboutFounderLetterSection />
        <AboutPrinciplesSection />
        <AboutSocialHubSection />
      </main>
      <AboutClosingFooterSection />
    </div>
  );
};

export default About;
