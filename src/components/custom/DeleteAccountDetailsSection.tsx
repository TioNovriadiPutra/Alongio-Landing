import { Fragment } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router";
import {
  DELETE_SECTIONS,
  DELETE_SIDEBAR_CONTENT,
  PRIVACY_CONTACT_EMAIL,
} from "../../interfaces";
import { Button } from "../shared";

const EASE_CALM: [number, number, number, number] = [0.22, 1, 0.36, 1];

const renderEmailLinkedText = (text: string) => {
  const parts = text.split(/(privacy@alongio\.id)/g);

  return parts.map((part, index) => {
    if (part === PRIVACY_CONTACT_EMAIL) {
      return (
        <a
          key={index}
          href={`mailto:${PRIVACY_CONTACT_EMAIL}`}
          className="font-bold underline decoration-ink/40 underline-offset-4 transition-colors duration-150 ease-enter hover:decoration-ink"
        >
          {PRIVACY_CONTACT_EMAIL}
        </a>
      );
    }

    return <Fragment key={index}>{part}</Fragment>;
  });
};

const DeleteAccountDetailsSection = () => {
  const prefersReducedMotion = useReducedMotion();

  const { requestCard, statusCard, relatedCard } = DELETE_SIDEBAR_CONTENT;

  const smooth = (delay: number, duration = 0.72) =>
    prefersReducedMotion
      ? { duration: 0 }
      : { duration, delay, ease: EASE_CALM };

  return (
    <section
      aria-label="Deletion request template and data breakdown"
      className="relative mx-auto w-full max-w-[1296px] pb-12 md:pb-14 lg:pb-16"
    >
      <div className="flex flex-col gap-6 md:gap-7 lg:grid lg:grid-cols-[340px_minmax(0,1fr)] lg:items-start lg:gap-8 xl:grid-cols-[368px_minmax(0,1fr)] xl:gap-10">
        <aside className="space-y-4.5 lg:sticky lg:top-24">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={smooth(0.14, 0.7)}
            className="rounded-[24px] border-[1.5px] border-ink bg-yellow p-5 text-ink md:p-6.5 lg:rounded-[30px]"
          >
            <p className="font-body text-[11.5px] font-bold uppercase leading-[16px] tracking-[0.08em] text-ink">
              {requestCard.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-[21px] font-bold leading-[26px] tracking-[-0.02em] text-ink lg:text-[23px] lg:leading-[28px]">
              {requestCard.title}
            </h2>

            <div className="mt-4 rounded-[18px] border border-ink/25 bg-cream p-4 font-body text-ink">
              <p className="text-[13.5px] font-bold leading-[20px]">
                {requestCard.toLine}
              </p>
              <p className="mt-1 text-[13.5px] font-bold leading-[20px]">
                {requestCard.subjectLine}
              </p>
              <p className="mt-2.5 text-[13px] leading-[19px] text-muted">
                {requestCard.bodyLinePrimary}
              </p>
              <p className="mt-2 text-[13px] font-medium leading-[19px] text-muted">
                {requestCard.bodyLineEmailHint}
              </p>
            </div>

            <div className="mt-4.5">
              <Button
                href={requestCard.mailtoHref}
                showArrow
                plateClassName="bg-cream"
                wrapperClassName="w-full"
                className="h-[48px] px-4 text-[13px] min-[375px]:px-5 min-[375px]:text-[14px]"
              >
                {requestCard.ctaLabel}
              </Button>
            </div>

            <p className="mt-3.5 font-body text-[12.5px] leading-[18px] text-ink">
              {requestCard.footnote}
            </p>
          </motion.div>

          <div className="hidden rounded-[26px] bg-cream-warm p-6 text-ink lg:block">
            <p className="font-body text-[11.5px] font-bold uppercase leading-[16px] tracking-[0.08em] text-ink/75">
              {statusCard.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-[18px] font-bold leading-[23px] tracking-[-0.02em] text-ink">
              {statusCard.title}
            </h2>
            <p className="mt-2 font-body text-[13.5px] leading-[20px] text-ink/75">
              {statusCard.body}
            </p>
          </div>

          <div className="hidden rounded-[24px] border-[1.5px] border-ink bg-cream p-5 text-ink lg:block">
            <p className="font-body text-[11.5px] font-bold uppercase leading-[16px] tracking-[0.08em] text-muted">
              {relatedCard.eyebrow}
            </p>
            <ul className="mt-2 space-y-0.5">
              {relatedCard.links.map((item) => (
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
          className="rounded-[24px] border-[1.5px] border-ink bg-cream-paper px-5 py-7 text-ink md:rounded-[28px] md:px-9 md:py-10 lg:rounded-[36px] lg:px-11 lg:py-11 xl:px-[48px] xl:py-[46px]"
        >
          {DELETE_SECTIONS.map((section, index) => (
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
                  className="font-display text-[20px] font-bold leading-[26px] tracking-[-0.022em] text-ink md:text-[23px] md:leading-[29px] lg:text-[25px] lg:leading-[31px]"
                >
                  {section.heading}
                </h2>
              </div>

              <p className="mt-4 font-body text-[14.5px] leading-[23px] text-ink md:text-[15.5px] md:leading-[25px] lg:text-[16px] lg:leading-[26px]">
                {section.paragraph}
              </p>

              {section.bullets && (
                <ul className="mt-4 space-y-3">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 font-body text-[14px] leading-[22px] text-ink md:text-[15px] md:leading-[24px] lg:text-[15.5px] lg:leading-[25px]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[9px] inline-block size-[7px] shrink-0 rounded-full bg-indigo"
                      />
                      <span>{renderEmailLinkedText(bullet)}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.dataColumns && (
                <div className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-2 md:gap-4.5">
                  {section.dataColumns.map((column) => (
                    <div
                      key={column.id}
                      className={`rounded-[22px] p-5 text-ink md:rounded-[24px] md:p-5.5 ${column.surfaceClass}`}
                    >
                      <h3 className="font-display text-[17px] font-bold leading-[22px] tracking-[-0.015em] text-ink lg:text-[17.5px]">
                        {column.title}
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {column.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 font-body text-[13.5px] leading-[20px] text-ink"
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

              {section.callout && (
                <div
                  className={`mt-5 rounded-[22px] border-[1.5px] border-ink p-5 text-ink md:p-6 ${section.callout.surfaceClass}`}
                >
                  <h3 className="font-display text-[17.5px] font-bold leading-[23px] tracking-[-0.02em] text-ink md:text-[18px]">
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

export default DeleteAccountDetailsSection;
