import { useEffect } from "react";
import AlongioPlusSection from "../components/custom/AlongioPlusSection";
import EcosystemLoopSection from "../components/custom/EcosystemLoopSection";
import FaqSection from "../components/custom/FaqSection";
import FooterSection from "../components/custom/FooterSection";
import HeartDiarySection from "../components/custom/HeartDiarySection";
import HeroSection from "../components/custom/HeroSection";
import LittleSparksSection from "../components/custom/LittleSparksSection";
import ThoughtfulAiSection from "../components/custom/ThoughtfulAiSection";
import TinyPlannerSection from "../components/custom/TinyPlannerSection";
import TwoModesSection from "../components/custom/TwoModesSection";
import { Navbar } from "../components/shared";
import { applyPageSeo, HOME_SEO_CONFIG } from "../utils";

const Home = () => {
  useEffect(() => {
    applyPageSeo(HOME_SEO_CONFIG);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-cream font-body text-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-14 size-[240px] rounded-full bg-lavender/40 md:-top-28 md:-right-24 md:size-[360px] md:bg-lavender/42 lg:-top-36 lg:-right-40 lg:size-[520px] 2xl:-right-32 2xl:size-[620px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[1530px] -left-[90px] size-[220px] rounded-full bg-yellow/22 md:top-[1110px] md:-left-[140px] md:size-[340px] lg:top-[860px] lg:-left-[210px] lg:size-[480px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[3295px] -right-[60px] size-[220px] rounded-full bg-pink/20 md:top-[2225px] md:-right-[130px] md:size-[360px] md:bg-yellow/24 lg:top-[1720px] lg:-right-[240px] lg:size-[520px] 2xl:top-[1680px] 2xl:-right-[220px] 2xl:size-[620px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[3439px] -left-[130px] hidden size-[360px] rounded-full bg-pink/20 md:block lg:top-[2600px] lg:-left-[180px] lg:size-[500px] 2xl:top-[2560px] 2xl:-left-[160px] 2xl:size-[580px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[5272px] -left-[90px] size-[220px] rounded-full bg-green/22 md:top-[4653px] md:left-auto md:-right-[122px] md:size-[360px] lg:top-[3440px] lg:-right-[200px] lg:size-[500px] 2xl:top-[3400px] 2xl:-right-[170px] 2xl:size-[600px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[7139px] -right-[70px] size-[240px] rounded-full bg-indigo/18 md:top-[5867px] md:right-auto md:-left-[130px] md:size-[380px] md:bg-indigo/16 lg:top-[4460px] lg:-left-[180px] lg:size-[540px] 2xl:top-[4420px] 2xl:-left-[160px] 2xl:size-[620px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[7080px] -right-[112px] hidden size-[340px] rounded-full bg-yellow/22 md:block lg:top-[5120px] lg:-right-[160px] lg:size-[460px] 2xl:top-[5080px] 2xl:-right-[140px] 2xl:size-[560px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[9006px] -left-[90px] size-[220px] rounded-full bg-lavender/42 md:top-[8092px] md:-left-[140px] md:size-[360px] md:bg-lavender/45 lg:top-[5860px] lg:-left-[200px] lg:size-[480px] 2xl:top-[5840px] 2xl:-left-[180px] 2xl:size-[580px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[9104px] -right-[102px] hidden size-[320px] rounded-full bg-yellow/22 md:block lg:top-[6680px] lg:-right-[180px] lg:size-[440px] 2xl:top-[6640px] 2xl:-right-[150px] 2xl:size-[540px]"
      />
      <Navbar />
      <main id="main-content" className="relative z-10 w-full px-4 md:px-8 lg:px-[72px]">
        <HeroSection />
        <TwoModesSection />
        <TinyPlannerSection />
        <HeartDiarySection />
        <LittleSparksSection />
        <ThoughtfulAiSection />
        <EcosystemLoopSection />
        <AlongioPlusSection />
        <FaqSection />
      </main>
      <FooterSection />
    </div>
  );
};

export default Home;
