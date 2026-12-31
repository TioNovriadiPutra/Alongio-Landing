import { Fragment, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Link } from "react-router";
import {
  ABOUT_CLOSING_CONTENT,
  ABOUT_FOOTER_LINKS,
  SITE_LAUNCH_CONFIG,
} from "../../interfaces";
import { showToast } from "../../utils";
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

const AboutClosingFooterSection = () => {
  const footerRef = useRef<HTMLElement>(null);
  const isInView = useInView(footerRef, { once: true, amount: "some" });
  const prefersReducedMotion = useReducedMotion();

  const revealed = prefersReducedMotion || isInView;
  const isExternalCta = SITE_LAUNCH_CONFIG.googlePlayUrl !== null;
  const ctaHref = SITE_LAUNCH_CONFIG.googlePlayUrl ?? undefined;
  const handlePreLaunchCta = () => {
    showToast(SITE_LAUNCH_CONFIG.preLaunchToastMessage);
  };

  const smooth = (delay: number, duration = 0.72) =>
    prefersReducedMotion
      ? { duration: 0 }
      : { duration, delay, ease: EASE_CALM };

  const bouncy = (delay: number) =>
    prefersReducedMotion ? { duration: 0 } : { ...SPRING_BOUNCY, delay };

  return (
    <footer
      ref={footerRef}
      aria-labelledby="about-closing-heading"
      className="relative z-10 mt-6 w-full px-4 pb-8 md:mt-8 md:px-8 md:pb-10 lg:mt-10 lg:px-[72px] lg:pb-12"
    >
      <div className="mx-auto w-full max-w-[1296px]">
        <motion.div
          initial={
            prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.98 }
          }
          animate={revealed ? { opacity: 1, y: 0, scale: 1 } : undefined}
          transition={smooth(0.04, 0.8)}
          className="relative overflow-hidden rounded-[32px] bg-yellow px-[22px] pt-7 pb-6 text-ink md:rounded-[40px] md:px-9 md:py-9 lg:rounded-[44px] lg:px-12 lg:py-12 xl:px-16 xl:py-[60px]"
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
            className="pointer-events-none absolute -top-[60px] -right-[42px] size-[180px] rounded-full bg-indigo/45 md:-top-[70px] md:-right-[56px] md:size-[260px] lg:-top-[90px] lg:-right-[44px] lg:size-[360px] lg:bg-indigo/72"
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
            className="pointer-events-none absolute -bottom-4 -left-[60px] size-[160px] rounded-full bg-pink/40 md:-bottom-[102px] md:-left-[70px] md:size-[220px] lg:-bottom-[124px] lg:-left-[80px] lg:size-[280px] lg:bg-pink/50"
          />

          <div className="relative z-10 flex flex-col items-center text-center md:flex-row md:items-center md:justify-between md:gap-6 md:text-left lg:gap-10">
            <div className="mb-3.5 md:hidden">
              <PairedMascots
                animateOnView
                entranceDelay={0.14}
                className="w-[122px]"
              />
            </div>

            <div className="w-full md:max-w-[500px] lg:max-w-[740px]">
              <h2
                id="about-closing-heading"
                className="font-display text-[31px] font-bold leading-[36px] tracking-[-0.032em] text-ink md:text-[40px] md:leading-[45px] md:tracking-[-0.03em] lg:text-[42px] lg:leading-[48px] xl:text-[48px] xl:leading-[54px] xl:tracking-[-0.031em]"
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
                    transition={smooth(0.14, 0.76)}
                    className="inline-block origin-center md:origin-left"
                  >
                    {ABOUT_CLOSING_CONTENT.headingLines[0]}
                    <br className="lg:hidden" />
                    <span className="hidden lg:inline"> </span>
                    {ABOUT_CLOSING_CONTENT.headingLines[1]}
                  </motion.span>
                </span>
              </h2>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={revealed ? { opacity: 1, y: 0 } : undefined}
                transition={smooth(0.24, 0.68)}
                className="mt-3 font-body text-[14.5px] leading-[21px] text-ink md:mt-3.5 md:max-w-[460px] md:text-[16.5px] md:leading-[24px] lg:mt-4 lg:max-w-[640px] lg:text-[18px] lg:leading-[27px]"
              >
                {ABOUT_CLOSING_CONTENT.subtitle}
              </motion.p>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center md:mt-6 md:justify-start md:gap-4 lg:mt-7 lg:gap-5">
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, y: 14, scale: 0.94 }
                  }
                  animate={
                    revealed ? { opacity: 1, y: 0, scale: 1 } : undefined
                  }
                  transition={bouncy(0.3)}
                  className="w-full sm:w-auto"
                >
                  <Button
                    href={ctaHref}
                    external={isExternalCta}
                    onClick={isExternalCta ? undefined : handlePreLaunchCta}
                    showArrow
                    plateClassName="bg-cream"
                    wrapperClassName="w-full sm:w-auto"
                    ariaLabel={
                      isExternalCta
                        ? "Get Alongio on Google Play"
                        : "Coming soon on Google Play"
                    }
                    className="h-[50px] px-6 text-[14px] md:h-[52px] md:px-6 md:text-[14.5px] lg:h-[56px] lg:px-7 lg:text-[15.5px]"
                  >
                    {SITE_LAUNCH_CONFIG.heroPrimaryCtaLabel}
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
                  transition={bouncy(0.38)}
                  className="w-full sm:w-auto"
                >
                  <Button
                    to="/"
                    variant="cream"
                    wrapperClassName="w-full sm:w-auto"
                    className="h-[48px] px-6 text-[14px] md:h-[52px] md:px-6 md:text-[14.5px] lg:h-[56px] lg:px-7 lg:text-[15px]"
                  >
                    {ABOUT_CLOSING_CONTENT.secondaryCtaLabel}
                  </Button>
                </motion.div>
              </div>
            </div>

            <div className="hidden shrink-0 md:block md:self-start md:pt-2 lg:self-center lg:pt-0 xl:mr-8">
              <PairedMascots
                animateOnView
                entranceDelay={0.2}
                className="w-[144px] lg:w-[164px] xl:w-[180px]"
              />
            </div>
          </div>
        </motion.div>

        <div
          aria-hidden="true"
          className="mt-8 h-px w-full bg-ink/20 md:mt-11 lg:mt-16 lg:bg-ink/14"
        />

        <div className="flex flex-col items-center gap-2.5 pt-5 md:flex-row md:items-center md:justify-between md:gap-4 md:pt-7 lg:pt-10">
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
            {ABOUT_FOOTER_LINKS.map((link, index) => {
              const isCurrent = link.to === "/about";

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
                  {index < ABOUT_FOOTER_LINKS.length - 1 && (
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

export default AboutClosingFooterSection;
