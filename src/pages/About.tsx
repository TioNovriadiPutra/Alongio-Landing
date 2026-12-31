import { useEffect } from "react";
import {
  AboutClosingFooterSection,
  AboutFounderLetterSection,
  AboutHeroSection,
  AboutPrinciplesSection,
  AboutSocialHubSection,
} from "../components/custom";
import { Navbar } from "../components/shared";
import { FOUNDER_SOCIAL_CONFIG } from "../interfaces";
import { applyPageSeo, SITE_ORIGIN } from "../utils";

const ABOUT_SEO_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${SITE_ORIGIN}/about#profile`,
      url: `${SITE_ORIGIN}/about`,
      name: "About Alongio — Built by Tio Novriadi Putra",
      description:
        "Meet Tio Novriadi Putra, frontend engineer (3+ years) and founder of Alongio, building psychology-aware AI and calm mobile apps.",
      mainEntity: {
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
        sameAs: [
          FOUNDER_SOCIAL_CONFIG.linkedinUrl,
          FOUNDER_SOCIAL_CONFIG.instagramUrl,
          "https://github.com/TioNovriadiPutra",
        ],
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
          name: "About & Founder",
          item: `${SITE_ORIGIN}/about`,
        },
      ],
    },
  ],
};

const About = () => {
  useEffect(() => {
    applyPageSeo({
      title: "About Alongio — Tio Novriadi Putra, Founder & Frontend Engineer",
      description:
        "Why Tio Novriadi Putra (frontend engineer with 3+ years of experience) built Alongio for calmer routines, private diaries, and human-first AI.",
      path: "/about",
      ogType: "profile",
      ogImage: `${SITE_ORIGIN}/og-about.png`,
      ogImageAlt:
        "Tio Novriadi Putra — Founder of Alongio & Frontend Engineer portrait and story card",
      jsonLd: ABOUT_SEO_JSON_LD,
    });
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
