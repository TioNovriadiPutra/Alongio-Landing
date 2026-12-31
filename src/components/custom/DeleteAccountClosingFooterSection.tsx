import { Fragment, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Link } from "react-router";
import { DELETE_CLOSING_CONTENT, LEGAL_FOOTER_LINKS } from "../../interfaces";
import { Button, PairedMascots } from "../shared";

const EASE_CALM: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Unhurried, playful springs aligned with Alongio landing section benchmarks.
const SPRING_BOUNCY = {
  type: "spring" as const,
  stiffness: 205,
  damping: 16,
  mass: 0.95,
};

const SPRING_HOVER = {
  type: "spring" as const,
  stiffness: 280,
  damping: 18,
};

const DeleteAccountClosingFooterSection = () => {
  const footerRef = useRef<HTMLElement>(null);
  const isInView = useInView(footerRef, { once: true, amount: "some" });
  const prefersReducedMotion = useReducedMotion();

  const revealed = prefersReducedMotion || isInView;

  const smooth = (delay: number, duration = 0.72) =>
    prefersReducedMotion
      ? { duration: 0 }
      : { duration, delay, ease: EASE_CALM };

  const bouncy = (delay: number) =>
    prefersReducedMotion ? { duration: 0 } : { ...SPRING_BOUNCY, delay };

  return (
    <footer
      ref={footerRef}
      aria-labelledby="delete-closing-heading"
      className="relative z-10 mt-2 w-full px-4 pb-8 md:mt-4 md:px-8 md:pb-10 lg:mt-4 lg:px-[72px] lg:pb-12"
    >
      <div className="mx-auto w-full max-w-[1296px]">
        <motion.div
          initial={
            prefersReducedMotion ? false : { opacity: 0, y: 26, scale: 0.98 }
          }
          animate={revealed ? { opacity: 1, y: 0, scale: 1 } : undefined}
          transition={smooth(0.04, 0.78)}
          className="relative overflow-hidden rounded-[32px] bg-ink px-5.5 pt-6 pb-6 text-cream md:rounded-[36px] md:px-9 md:py-9 lg:rounded-[40px] lg:px-14 lg:py-13 xl:px-16 xl:py-14"
        >
          <motion.div
            aria-hidden="true"
            initial={
              prefersReducedMotion
                ? false
                : { scale: 0.55, x: 24, y: -24, opacity: 0 }
            }
            animate={
              revealed ? { scale: 1, x: 0, y: 0, opacity: 1 } : undefined
            }
            transition={bouncy(0.16)}
            className="pointer-events-none absolute -top-[50px] -right-[40px] size-[170px] rounded-full bg-pink/25 md:-top-[80px] md:-right-[40px] md:size-[260px] lg:-top-[90px] lg:right-[24px] lg:size-[320px]"
          />
          <motion.div
            aria-hidden="true"
            initial={
              prefersReducedMotion
                ? false
                : { scale: 0.55, x: -24, y: 24, opacity: 0 }
            }
            animate={
              revealed ? { scale: 1, x: 0, y: 0, opacity: 1 } : undefined
            }
            transition={bouncy(0.24)}
            className="pointer-events-none absolute -bottom-[110px] -left-[80px] hidden size-[220px] rounded-full bg-indigo/25 md:block lg:size-[260px]"
          />

          <div className="relative z-10 flex flex-col items-center text-center md:flex-row md:items-center md:justify-between md:gap-8 md:text-left">
            <div className="mb-3.5 md:hidden">
              <PairedMascots
                variant="dark"
                animateOnView
                entranceDelay={0.14}
                className="w-[122px]"
              />
            </div>

            <div className="w-full md:max-w-[520px] lg:max-w-[820px]">
              <h2
                id="delete-closing-heading"
                className="font-display text-[28px] font-bold leading-[33px] tracking-[-0.03em] text-cream md:text-[34px] md:leading-[40px] lg:text-[42px] lg:leading-[48px]"
              >
                <span className="block overflow-hidden pb-1.5 -mb-1.5">
                  <motion.span
                    initial={
                      prefersReducedMotion
                        ? false
                        : { opacity: 0, y: "105%", rotate: 1 }
                    }
                    animate={
                      revealed ? { opacity: 1, y: "0%", rotate: 0 } : undefined
                    }
                    transition={smooth(0.14, 0.74)}
                    className="inline-block origin-center md:origin-left"
                  >
                    {DELETE_CLOSING_CONTENT.heading}
                  </motion.span>
                </span>
              </h2>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={revealed ? { opacity: 1, y: 0 } : undefined}
                transition={smooth(0.22, 0.66)}
                className="mt-2.5 font-body text-[14px] leading-[21px] text-cream/85 md:mt-3 md:text-[15.5px] md:leading-[23px] lg:text-[17px] lg:leading-[26px]"
              >
                {DELETE_CLOSING_CONTENT.subtitle}
              </motion.p>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center md:mt-6 md:justify-start md:gap-3.5 lg:mt-7 lg:gap-4">
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, y: 14, scale: 0.94 }
                  }
                  animate={
                    revealed ? { opacity: 1, y: 0, scale: 1 } : undefined
                  }
                  transition={bouncy(0.28)}
                  className="w-full sm:w-auto"
                >
                  <Button
                    href={`mailto:${DELETE_CLOSING_CONTENT.email}`}
                    variant="accent"
                    showArrow
                    wrapperClassName="w-full focus-visible:outline-yellow sm:w-auto"
                    className="h-[48px] px-4 text-[13px] min-[375px]:px-6 min-[375px]:text-[14px] lg:h-[52px] lg:px-6 lg:text-[14.5px]"
                  >
                    {DELETE_CLOSING_CONTENT.emailCtaLabel}
                  </Button>
                </motion.div>

                <motion.div
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, y: 14, scale: 0.94 }
                  }
                  animate={
                    revealed ? { opacity: 1, y: 0, scale: 1 } : undefined
                  }
                  transition={bouncy(0.35)}
                  className="w-full sm:w-auto"
                >
                  <Button
                    to="/privacy"
                    variant="cream"
                    plateClassName="bg-yellow"
                    wrapperClassName="w-full focus-visible:outline-yellow sm:w-auto"
                    className="h-[48px] px-6 text-[14px] lg:h-[52px] lg:px-6 lg:text-[14.5px]"
                  >
                    {DELETE_CLOSING_CONTENT.privacyCtaLabel}
                  </Button>
                </motion.div>

                <motion.div
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, y: 14, scale: 0.94 }
                  }
                  animate={
                    revealed ? { opacity: 1, y: 0, scale: 1 } : undefined
                  }
                  transition={bouncy(0.42)}
                  className="w-full sm:w-auto"
                >
                  <Button
                    to="/terms"
                    variant="dark-outline"
                    wrapperClassName="w-full focus-visible:outline-yellow sm:w-auto"
                    className="h-[48px] px-6 text-[14px] lg:h-[52px] lg:px-6 lg:text-[14.5px]"
                  >
                    {DELETE_CLOSING_CONTENT.termsCtaLabel}
                  </Button>
                </motion.div>
              </div>
            </div>

            <div className="hidden shrink-0 md:block xl:mr-6">
              <PairedMascots
                variant="dark"
                animateOnView
                entranceDelay={0.2}
                className="w-[144px] lg:w-[168px]"
              />
            </div>
          </div>
        </motion.div>

        <div
          aria-hidden="true"
          className="mt-8 h-px w-full bg-ink/20 md:mt-10 lg:mt-12"
        />

        <div className="flex flex-col items-center gap-2.5 pt-5 md:flex-row md:items-center md:justify-between md:gap-4 md:pt-7 lg:pt-8">
          <motion.div
            whileHover={prefersReducedMotion ? undefined : { y: -2 }}
            transition={SPRING_HOVER}
          >
            <Link
              to="/"
              aria-label="Alongio home"
              className="inline-flex min-h-[44px] items-center rounded-sm font-display text-[22px] font-bold leading-none tracking-[-0.035em] text-ink md:text-[24px] lg:text-[28px]"
            >
              <span className="inline-flex items-baseline">
                alongio
                <span
                  aria-hidden="true"
                  className="ml-0.5 inline-block size-[6.5px] rounded-full bg-indigo md:size-[7.5px] lg:size-2"
                />
              </span>
            </Link>
          </motion.div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-body text-[12px] leading-[19px] text-muted md:gap-x-3 md:text-[13px] lg:gap-x-4 lg:text-[14px]"
          >
            {LEGAL_FOOTER_LINKS.map((link, index) => {
              const isCurrent = link.to === "/delete-account";

              return (
                <Fragment key={link.id}>
                  <Link
                    to={link.to}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`inline-flex min-h-[44px] items-center rounded-sm px-1 transition-colors duration-150 ease-enter hover:text-ink ${
                      isCurrent ? "font-bold text-ink" : ""
                    }`}
                  >
                    <span className="md:hidden">{link.labelMobile}</span>
                    <span className="hidden md:inline lg:hidden">
                      {link.labelTablet}
                    </span>
                    <span className="hidden lg:inline">{link.labelDesktop}</span>
                  </Link>
                  {index < LEGAL_FOOTER_LINKS.length - 1 && (
                    <span aria-hidden="true" className="opacity-60">
                      ·
                    </span>
                  )}
                </Fragment>
              );
            })}
          </nav>

          <p className="font-body text-[12px] leading-[19px] text-muted md:text-[13px] lg:text-[14px]">
            © 2026 Alongio
          </p>
        </div>
      </div>
    </footer>
  );
};

export default DeleteAccountClosingFooterSection;
