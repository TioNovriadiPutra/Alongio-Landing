import { Fragment } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router";
import { FOOTER_LINKS, SITE_LAUNCH_CONFIG } from "../../interfaces";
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

const VIEWPORT_ONCE = { once: true, amount: "some" } as const;

const FooterSection = () => {
  const prefersReducedMotion = useReducedMotion();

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
      id="download"
      aria-labelledby="download-heading"
      className="relative z-10 mt-10 w-full scroll-mt-24 px-3 pb-6 md:mt-12 md:px-5 md:pb-5 lg:mt-14 lg:px-6 lg:pb-6 2xl:px-12"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={smooth(0.04, 0.8)}
        className="relative mx-auto w-full max-w-[1824px] overflow-hidden rounded-t-[40px] rounded-b-[26px] bg-ink px-5 pt-8 pb-6 text-cream md:rounded-t-[48px] md:rounded-b-[32px] md:px-9 md:pt-11 md:pb-8 lg:rounded-t-[56px] lg:rounded-b-[36px] lg:px-14 lg:pt-12 lg:pb-8"
      >
        <motion.div
          aria-hidden="true"
          initial={
            prefersReducedMotion
              ? false
              : { scale: 0.55, x: -24, y: -24, opacity: 0 }
          }
          whileInView={{ scale: 1, x: 0, y: 0, opacity: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={bouncy(0.16)}
          className="pointer-events-none absolute -top-[50px] -left-[60px] size-[180px] rounded-full bg-indigo/22 md:-top-[80px] md:-left-[90px] md:size-[300px] lg:size-[360px] lg:bg-indigo/25 2xl:-left-[60px] 2xl:size-[420px]"
        />
        <motion.div
          aria-hidden="true"
          initial={
            prefersReducedMotion ? false : { scale: 0.55, x: 24, y: 20, opacity: 0 }
          }
          whileInView={{ scale: 1, x: 0, y: 0, opacity: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={bouncy(0.24)}
          className="pointer-events-none absolute top-[80px] -right-[54px] size-[180px] rounded-full bg-pink/20 md:top-[60px] md:-right-[80px] md:size-[280px] lg:-right-[68px] lg:size-[340px] lg:bg-pink/25 2xl:top-[50px] 2xl:-right-[56px] 2xl:size-[400px]"
        />
        <motion.div
          aria-hidden="true"
          initial={
            prefersReducedMotion
              ? false
              : { scale: 0.55, x: 16, y: -20, opacity: 0 }
          }
          whileInView={{ scale: 1, x: 0, y: 0, opacity: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={bouncy(0.3)}
          className="pointer-events-none absolute -top-[120px] right-[80px] hidden size-[220px] rounded-full bg-yellow/18 md:block lg:-top-[140px] lg:right-[152px] lg:size-[260px] 2xl:right-[204px] 2xl:size-[300px]"
        />

        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="relative flex w-full max-w-[560px] items-center justify-center">
            <motion.div
              aria-hidden="true"
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, scale: 0.55, rotate: -45 }
              }
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={bouncy(0.34)}
              className="absolute bottom-1 left-[52px] hidden md:block lg:bottom-0 lg:left-2"
            >
              <motion.svg
                viewBox="0 0 40 40"
                fill="none"
                whileHover={
                  prefersReducedMotion ? undefined : { rotate: 18, scale: 1.12 }
                }
                transition={SPRING_HOVER}
                className="size-[35px] overflow-visible select-none lg:size-10"
              >
                <path
                  d="M20 2 L24.5 15.5 L38 20 L24.5 24.5 L20 38 L15.5 24.5 L2 20 L15.5 15.5 Z"
                  fill="var(--color-yellow)"
                  stroke="var(--color-ink)"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </motion.svg>
            </motion.div>

            <PairedMascots
              variant="dark"
              animateOnView
              entranceDelay={0.14}
              className="w-[118px] md:w-[144px] lg:w-[164px]"
            />

            <motion.div
              aria-hidden="true"
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, scale: 0.55, rotate: 45 }
              }
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={bouncy(0.4)}
              className="absolute right-[52px] -bottom-1 hidden md:block lg:right-0 lg:-bottom-2"
            >
              <motion.svg
                viewBox="0 0 36 36"
                fill="none"
                whileHover={
                  prefersReducedMotion ? undefined : { rotate: -18, scale: 1.12 }
                }
                transition={SPRING_HOVER}
                className="size-[32px] overflow-visible select-none lg:size-9"
              >
                <path
                  d="M18 1.5 L22 14 L34.5 18 L22 22 L18 34.5 L14 22 L1.5 18 L14 14 Z"
                  fill="var(--color-pink)"
                  stroke="var(--color-ink)"
                  strokeWidth="1.65"
                  strokeLinejoin="round"
                />
              </motion.svg>
            </motion.div>
          </div>

          <motion.h2
            id="download-heading"
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="mt-3.5 font-display text-[38px] font-bold leading-[42px] tracking-[-0.032em] text-cream md:mt-6 md:text-[50px] md:leading-[54px] lg:mt-7 lg:text-[58px] lg:leading-[64px] xl:text-[64px] xl:leading-[70px] xl:tracking-[-0.031em]"
          >
            <span className="block overflow-hidden pb-1.5 -mb-1.5">
              <motion.span
                variants={{
                  hidden: { opacity: 0, y: "105%", rotate: 1 },
                  visible: {
                    opacity: 1,
                    y: "0%",
                    rotate: 0,
                    transition: smooth(0.18, 0.76),
                  },
                }}
                className="inline-block origin-center"
              >
                Life is better <br className="sm:hidden" />
                in two.
              </motion.span>
            </span>
          </motion.h2>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={smooth(0.28, 0.68)}
            className="mt-2.5 max-w-[318px] font-body text-[14.5px] leading-[21px] text-cream/86 sm:max-w-[560px] md:mt-3 md:text-[17px] md:leading-[25px] lg:max-w-[720px] lg:text-[19px] lg:leading-[28px] lg:text-lavender"
          >
            Plans, memories, and daily sparks — with gentle reflections built to
            keep everyday life warm.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={bouncy(0.34)}
            className="mt-5 w-full max-w-[326px] md:mt-6 md:w-auto md:max-w-none lg:mt-7"
          >
            <Button
              variant="accent"
              href={ctaHref}
              external={isExternalCta}
              onClick={isExternalCta ? undefined : handlePreLaunchCta}
              showArrow
              wrapperClassName="w-full focus-visible:outline-yellow md:w-auto"
              ariaLabel={
                isExternalCta
                  ? "Get Alongio on Google Play"
                  : "Coming soon on Google Play"
              }
              className="h-[52px] px-6 text-[14px] md:h-[56px] md:px-7 md:text-[16px] lg:h-[60px] lg:px-8 lg:text-[17px]"
            >
              {SITE_LAUNCH_CONFIG.heroPrimaryCtaLabel}
            </Button>
          </motion.div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={smooth(0.42, 0.6)}
            className="mt-3.5 font-body text-[12.5px] leading-[18px] text-cream/72 md:mt-4 md:text-[13.5px] lg:mt-[18px] lg:text-[14px] lg:text-lavender/82"
          >
            <span className="md:hidden">
              Android pre-launch · iOS planned next
            </span>
            <span className="hidden md:inline">
              Android pre-launch (verification in progress) · iOS planned next
            </span>
          </motion.p>
        </div>

        <div className="relative z-10 mx-auto mt-6 w-full max-w-[1280px] md:mt-10 lg:mt-12 2xl:max-w-[1440px]">
          <div aria-hidden="true" className="h-px w-full bg-cream/20 lg:bg-cream/16" />

          <div className="flex flex-col items-center gap-2.5 pt-4 md:flex-row md:items-center md:justify-between md:gap-4 md:pt-6 lg:pt-7">
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              transition={SPRING_HOVER}
            >
              <Link
                to="/"
                aria-label="Alongio home"
                className="inline-flex items-baseline rounded-sm font-display text-[22px] font-bold leading-none tracking-[-0.035em] text-cream focus-visible:outline-yellow md:text-[24px] lg:text-[28px]"
              >
                <span>alongio</span>
                <span
                  aria-hidden="true"
                  className="ml-0.5 inline-block size-[6.5px] rounded-full bg-pink md:size-[7.5px] lg:size-2 lg:bg-indigo"
                />
              </Link>
            </motion.div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-body text-[12px] leading-[19px] text-cream/80 md:gap-x-3 md:text-[13px] lg:gap-x-4 lg:text-[14px] lg:text-lavender"
            >
              {FOOTER_LINKS.map((link, index) => (
                <Fragment key={link.id}>
                  <Link
                    to={link.to}
                    className="inline-flex min-h-[44px] items-center rounded-sm px-1 transition-colors duration-150 ease-enter hover:text-yellow focus-visible:outline-yellow"
                  >
                    <span className="md:hidden">{link.labelMobile}</span>
                    <span className="hidden md:inline lg:hidden">
                      {link.labelTablet}
                    </span>
                    <span className="hidden lg:inline">{link.labelDesktop}</span>
                  </Link>
                  {index < FOOTER_LINKS.length - 1 && (
                    <span aria-hidden="true" className="opacity-60">
                      ·
                    </span>
                  )}
                </Fragment>
              ))}
            </nav>

            <p className="font-body text-[12px] leading-[19px] text-cream/72 md:text-[13px] lg:text-[14px] lg:text-lavender">
              © 2026 Alongio
            </p>
          </div>
        </div>
      </motion.div>
    </footer>
  );
};

export default FooterSection;
