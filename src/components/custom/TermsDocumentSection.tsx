import { Fragment, useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router";
import {
  SUPPORT_CONTACT_EMAIL,
  TERMS_SECTIONS,
  TERMS_SIDEBAR_CONTENT,
} from "../../interfaces";
import { Button } from "../shared";

const EASE_CALM: [number, number, number, number] = [0.22, 1, 0.36, 1];

const TOC_PILL_SPRING = {
  type: "spring" as const,
  stiffness: 320,
  damping: 26,
  mass: 0.85,
};

const INLINE_LINK_PATTERN =
  /(Privacy Policy \(\/privacy\)|Account & Data Deletion Guide \(\/delete-account\)|support@alongio\.id)/g;

const renderLinkedText = (text: string) => {
  const parts = text.split(INLINE_LINK_PATTERN);

  return parts.map((part, index) => {
    if (part === "Privacy Policy (/privacy)") {
      return (
        <Link
          key={index}
          to="/privacy"
          className="font-bold underline decoration-ink/40 underline-offset-4 transition-colors duration-150 ease-enter hover:decoration-ink"
        >
          Privacy Policy
        </Link>
      );
    }
    if (part === "Account & Data Deletion Guide (/delete-account)") {
      return (
        <Link
          key={index}
          to="/delete-account"
          className="font-bold underline decoration-ink/40 underline-offset-4 transition-colors duration-150 ease-enter hover:decoration-ink"
        >
          Account &amp; Data Deletion Guide
        </Link>
      );
    }
    if (part === SUPPORT_CONTACT_EMAIL) {
      return (
        <a
          key={index}
          href={`mailto:${SUPPORT_CONTACT_EMAIL}`}
          className="font-bold underline decoration-ink/40 underline-offset-4 transition-colors duration-150 ease-enter hover:decoration-ink"
        >
          {SUPPORT_CONTACT_EMAIL}
        </a>
      );
    }

    return <Fragment key={index}>{part}</Fragment>;
  });
};

const TermsDocumentSection = () => {
  const [activeSectionId, setActiveSectionId] = useState<string>(
    TERMS_SECTIONS[0].id,
  );

  const prefersReducedMotion = useReducedMotion();

  const smooth = (delay: number, duration = 0.72) =>
    prefersReducedMotion
      ? { duration: 0 }
      : { duration, delay, ease: EASE_CALM };

  useEffect(() => {
    const sectionElements = TERMS_SECTIONS.map((section) =>
      document.getElementById(section.id),
    ).filter((el): el is HTMLElement => el !== null);

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          );
        if (visible[0]?.target.id) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-112px 0px -65% 0px",
        threshold: 0,
      },
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      aria-label="Full Terms of Service document"
      className="relative mx-auto w-full max-w-[1296px] pb-12 md:pb-14 lg:pb-16"
    >
      <div className="mb-6 rounded-[24px] bg-cream-warm p-4.5 md:mb-7 md:rounded-[28px] md:p-6 lg:hidden">
        <p className="font-body text-[11.5px] font-bold uppercase leading-[16px] tracking-[0.08em] text-ink/75">
          {TERMS_SIDEBAR_CONTENT.tocEyebrowCompact}
        </p>
        <nav aria-label="Terms of service sections" className="mt-3">
          <ol className="grid grid-cols-1 gap-1.5 md:grid-cols-2 md:gap-2">
            {TERMS_SECTIONS.map((section) => {
              const isActive = activeSectionId === section.id;

              return (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    onClick={() => setActiveSectionId(section.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex min-h-[44px] items-center rounded-[12px] px-3.5 font-body text-[13px] leading-snug text-ink transition-colors duration-150 ease-enter hover:bg-cream ${
                      isActive ? "bg-yellow font-bold" : "font-medium"
                    }`}
                  >
                    {section.tocLabel}
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>
      </div>

      <div className="lg:grid lg:grid-cols-[300px_minmax(0,1fr)] lg:items-start lg:gap-8 xl:grid-cols-[332px_minmax(0,1fr)] xl:gap-10">
        <aside className="hidden lg:sticky lg:top-24 lg:block lg:space-y-4.5">
          <div className="rounded-[28px] bg-cream-warm p-4 xl:p-5">
            <p className="px-2.5 pt-1 font-body text-[11.5px] font-bold uppercase leading-[16px] tracking-[0.08em] text-ink/75">
              {TERMS_SIDEBAR_CONTENT.tocEyebrowDesktop}
            </p>
            <nav aria-label="Table of contents" className="mt-3">
              <ol className="space-y-1">
                {TERMS_SECTIONS.map((section) => {
                  const isActive = activeSectionId === section.id;

                  return (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        onClick={() => setActiveSectionId(section.id)}
                        aria-current={isActive ? "location" : undefined}
                        className={`relative flex min-h-[44px] items-center rounded-[12px] px-3.5 py-2 font-body text-[12.5px] leading-[18px] text-ink transition-colors duration-150 ease-enter hover:bg-cream/70 ${
                          isActive ? "font-bold" : "font-medium"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="terms-toc-active-pill"
                            aria-hidden="true"
                            transition={
                              prefersReducedMotion
                                ? { duration: 0 }
                                : TOC_PILL_SPRING
                            }
                            style={{ borderRadius: 12 }}
                            className="pointer-events-none absolute inset-0 bg-yellow"
                          />
                        )}
                        <span className="relative z-10">{section.tocLabel}</span>
                      </a>
                    </li>
                  );
                })}
              </ol>
            </nav>
          </div>

          <div className="rounded-[28px] bg-pink p-6 text-ink">
            <p className="font-body text-[11.5px] font-bold uppercase leading-[16px] tracking-[0.08em] text-ink">
              {TERMS_SIDEBAR_CONTENT.subscriptionCard.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-[20px] font-bold leading-[25px] tracking-[-0.02em] text-ink">
              {TERMS_SIDEBAR_CONTENT.subscriptionCard.title}
            </h2>
            <p className="mt-2 font-body text-[14px] leading-[20px] text-ink">
              {TERMS_SIDEBAR_CONTENT.subscriptionCard.description}
            </p>
            <div className="mt-4">
              <Button
                href={`#${TERMS_SIDEBAR_CONTENT.subscriptionCard.targetSectionId}`}
                onClick={() =>
                  setActiveSectionId(
                    TERMS_SIDEBAR_CONTENT.subscriptionCard.targetSectionId,
                  )
                }
                showArrow
                arrowSymbol="↓"
                plateClassName="bg-cream"
                wrapperClassName="w-full"
                className="h-[44px] px-4 text-[13.5px]"
              >
                {TERMS_SIDEBAR_CONTENT.subscriptionCard.ctaLabel}
              </Button>
            </div>
          </div>

          <div className="rounded-[24px] border-[1.5px] border-ink bg-cream p-5 text-ink">
            <p className="font-body text-[11.5px] font-bold uppercase leading-[16px] tracking-[0.08em] text-muted">
              {TERMS_SIDEBAR_CONTENT.relatedCard.eyebrow}
            </p>
            <ul className="mt-2 space-y-0.5">
              {TERMS_SIDEBAR_CONTENT.relatedCard.links.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.to}
                    className="inline-flex min-h-[44px] w-full items-center justify-between gap-2 rounded-lg font-body text-[14px] font-bold text-ink transition-colors duration-150 ease-enter hover:text-muted"
                  >
                    <span>
                      {item.label}{" "}
                      <span className="font-medium text-muted">
                        {item.pathHint}
                      </span>
                    </span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <motion.article
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={smooth(0.18, 0.72)}
          className="rounded-[28px] border-[1.5px] border-ink bg-cream-paper px-5 py-7 text-ink md:rounded-[32px] md:px-9 md:py-10 lg:rounded-[36px] lg:px-11 lg:py-11 xl:px-[52px] xl:py-[48px]"
        >
          {TERMS_SECTIONS.map((section, index) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-heading`}
              className={`scroll-mt-28 ${
                index > 0
                  ? "mt-7 border-t border-ink/14 pt-7 md:mt-9 md:pt-9 lg:mt-10 lg:pt-10"
                  : ""
              }`}
            >
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3.5">
                <span
                  className={`inline-flex h-[28px] w-[44px] shrink-0 items-center justify-center rounded-pill font-display text-[12.5px] font-bold leading-none text-ink ${section.pillSurfaceClass}`}
                >
                  {section.number}
                </span>
                <h2
                  id={`${section.id}-heading`}
                  className="font-display text-[21px] font-bold leading-[27px] tracking-[-0.022em] text-ink md:text-[24px] md:leading-[30px] lg:text-[26px] lg:leading-[32px]"
                >
                  {section.heading}
                </h2>
              </div>

              <div className="mt-4 space-y-3.5">
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="font-body text-[14.5px] leading-[23px] text-ink md:text-[15.5px] md:leading-[25px] lg:text-[16px] lg:leading-[26px]"
                  >
                    {renderLinkedText(paragraph)}
                  </p>
                ))}
              </div>

              {section.planColumns && (
                <div className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-2 md:gap-4.5">
                  {section.planColumns.map((column) => (
                    <div
                      key={column.id}
                      className={`rounded-[22px] p-5 text-ink md:rounded-[24px] md:p-5.5 ${column.surfaceClass}`}
                    >
                      <h3 className="font-display text-[17px] font-bold leading-[22px] tracking-[-0.015em] text-ink lg:text-[17.5px]">
                        {column.title}
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {column.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 font-body text-[13.5px] leading-[20px] text-ink md:text-[14px] md:leading-[21px]"
                          >
                            <span aria-hidden="true" className="font-bold">
                              •
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {section.bullets && (
                <ul className="mt-4.5 space-y-3">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet.id}
                      className="flex items-start gap-3 font-body text-[14px] leading-[22px] text-ink md:text-[15px] md:leading-[24px] lg:text-[15.5px] lg:leading-[25px]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[9px] inline-block size-[7px] shrink-0 rounded-full bg-indigo"
                      />
                      <span>
                        {bullet.lead && (
                          <>
                            <strong className="font-bold">{bullet.lead}</strong>{" "}
                          </>
                        )}
                        {bullet.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {section.afterParagraph && (
                <p className="mt-4.5 font-body text-[14.5px] leading-[23px] text-ink md:text-[15.5px] md:leading-[25px] lg:text-[16px] lg:leading-[26px]">
                  {section.afterParagraph}
                </p>
              )}

              {section.callout && (
                <div
                  className={`mt-5 rounded-[22px] border-[1.5px] border-ink p-5 text-ink md:rounded-[24px] md:p-6 ${section.callout.surfaceClass}`}
                >
                  <h3 className="font-display text-[17.5px] font-bold leading-[23px] tracking-[-0.02em] text-ink md:text-[19px] lg:text-[20px] lg:leading-[25px]">
                    {section.callout.title}
                  </h3>
                  <p className="mt-2 font-body text-[14px] leading-[21px] text-ink md:text-[14.5px]">
                    {section.callout.body}
                  </p>
                </div>
              )}
            </section>
          ))}
        </motion.article>
      </div>
    </section>
  );
};

export default TermsDocumentSection;
