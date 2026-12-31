import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ABOUT_SOCIAL_HUB_CONTENT } from "../../interfaces";
import { Button } from "../shared";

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

const ICON_WIGGLE_VARIANTS = {
  rest: { rotate: 0, scale: 1 },
  hover: { rotate: -6, scale: 1.07, transition: SPRING_HOVER },
};

const AboutSocialHubSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: "some" });
  const prefersReducedMotion = useReducedMotion();

  const revealed = prefersReducedMotion || isInView;

  const smooth = (delay: number, duration = 0.72) =>
    prefersReducedMotion
      ? { duration: 0 }
      : { duration, delay, ease: EASE_CALM };

  const bouncy = (delay: number) =>
    prefersReducedMotion ? { duration: 0 } : { ...SPRING_BOUNCY, delay };

  return (
    <section
      ref={sectionRef}
      id="connect"
      aria-labelledby="connect-heading"
      className="relative mx-auto mt-2 w-full max-w-[1296px] scroll-mt-24 pb-4 md:mt-4 lg:mt-4 lg:pb-6"
    >
      <motion.div
        initial={
          prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.98 }
        }
        animate={revealed ? { opacity: 1, y: 0, scale: 1 } : undefined}
        transition={smooth(0.04, 0.8)}
        className="relative overflow-hidden rounded-[32px] bg-ink px-5 py-7 text-cream md:rounded-[40px] md:px-8 md:py-9 lg:rounded-[48px] lg:px-12 lg:py-12 xl:px-[60px] xl:py-14"
      >
        <motion.div
          aria-hidden="true"
          initial={
            prefersReducedMotion
              ? false
              : { scale: 0.55, x: -24, y: -24, opacity: 0 }
          }
          animate={
            revealed ? { scale: 1, x: 0, y: 0, opacity: 1 } : undefined
          }
          transition={bouncy(0.16)}
          className="pointer-events-none absolute -top-[60px] -left-[60px] size-[180px] rounded-full bg-indigo/22 md:-top-[90px] md:-left-[90px] md:size-[280px] lg:-top-[100px] lg:-left-[100px] lg:size-[380px] lg:bg-indigo/18"
        />
        <motion.div
          aria-hidden="true"
          initial={
            prefersReducedMotion
              ? false
              : { scale: 0.55, x: 24, y: 24, opacity: 0 }
          }
          animate={
            revealed ? { scale: 1, x: 0, y: 0, opacity: 1 } : undefined
          }
          transition={bouncy(0.24)}
          className="pointer-events-none absolute right-[-62px] bottom-[140px] size-[200px] rounded-full bg-pink/22 md:right-[-96px] md:bottom-[87px] md:size-[280px] lg:right-[-104px] lg:-bottom-[40px] lg:size-[380px] lg:bg-pink/20"
        />
        <motion.div
          aria-hidden="true"
          initial={
            prefersReducedMotion
              ? false
              : { scale: 0.55, x: 16, y: -20, opacity: 0 }
          }
          animate={
            revealed ? { scale: 1, x: 0, y: 0, opacity: 1 } : undefined
          }
          transition={bouncy(0.3)}
          className="pointer-events-none absolute -top-[110px] right-6 hidden size-[220px] rounded-full bg-yellow/16 md:block lg:-top-[140px] lg:right-[76px] lg:size-[280px] lg:bg-yellow/14"
        />

        <div className="relative z-10">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            animate={revealed ? { opacity: 1, y: 0 } : undefined}
            transition={smooth(0.1, 0.6)}
            className="font-body text-[10.5px] font-bold uppercase leading-[15px] tracking-[0.06em] text-yellow md:text-[11.5px] md:leading-[16px] md:tracking-[0.08em] lg:text-[12px] lg:tracking-[0.115em]"
          >
            {ABOUT_SOCIAL_HUB_CONTENT.eyebrow}
          </motion.p>

          <h2
            id="connect-heading"
            className="mt-1.5 max-w-[1080px] font-display text-[28px] font-bold leading-[33px] tracking-[-0.032em] text-cream md:mt-2.5 md:text-[36px] md:leading-[42px] md:tracking-[-0.03em] lg:mt-3.5 lg:text-[42px] lg:leading-[48px] xl:text-[46px] xl:leading-[52px]"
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
                transition={smooth(0.16, 0.76)}
                className="block origin-left"
              >
                {ABOUT_SOCIAL_HUB_CONTENT.heading}
              </motion.span>
            </span>
          </h2>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={revealed ? { opacity: 1, y: 0 } : undefined}
            transition={smooth(0.24, 0.68)}
            className="mt-2.5 max-w-[880px] font-body text-[13.5px] leading-[20px] text-lavender md:mt-3 md:text-[15.5px] md:leading-[23px] lg:text-[17.5px] lg:leading-[26px]"
          >
            {ABOUT_SOCIAL_HUB_CONTENT.subtitle}
          </motion.p>

          <div className="mt-5 grid grid-cols-1 gap-4 md:mt-6 md:grid-cols-2 md:gap-5 lg:mt-8 lg:gap-8">
            {ABOUT_SOCIAL_HUB_CONTENT.cards.map((card, index) => (
              <motion.article
                key={card.id}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, y: 26, scale: 0.96 }
                }
                animate={revealed ? { opacity: 1, y: 0, scale: 1 } : undefined}
                transition={smooth(0.26 + index * 0.14, 0.74)}
                className="flex"
              >
                <motion.div
                  initial="rest"
                  animate="rest"
                  whileHover={prefersReducedMotion ? undefined : "hover"}
                  variants={{
                    rest: { y: 0 },
                    hover: { y: -4, transition: SPRING_HOVER },
                  }}
                  className={`relative flex w-full flex-col justify-between overflow-hidden rounded-[26px] p-[18px] text-ink md:rounded-[30px] md:p-5 lg:rounded-[34px] lg:p-7 xl:p-8 ${card.surfaceClass}`}
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-10 -right-[22px] size-[160px] rounded-full md:-top-[50px] md:-right-[50px] md:size-[180px] lg:-top-[60px] lg:-right-[68px] lg:size-[220px] ${card.orbClass}`}
                  />

                  <div className="relative z-10">
                    <div className="flex items-center gap-2.5 lg:gap-3.5">
                      <motion.div
                        aria-hidden="true"
                        variants={ICON_WIGGLE_VARIANTS}
                        className="shrink-0"
                      >
                        {card.id === "linkedin" ? (
                          <svg
                            viewBox="0 0 48 48"
                            fill="none"
                            className="size-[38px] overflow-visible select-none md:size-10 lg:size-12"
                          >
                            <rect
                              x="4"
                              y="4"
                              width="40"
                              height="40"
                              rx="12"
                              fill="var(--color-cream)"
                              stroke="var(--color-ink)"
                              strokeWidth="2.5"
                            />
                            <circle
                              cx="16"
                              cy="16"
                              r="2.6"
                              fill="var(--color-ink)"
                            />
                            <rect
                              x="13.5"
                              y="21"
                              width="5"
                              height="14"
                              rx="2"
                              fill="var(--color-ink)"
                            />
                            <path
                              d="M23 21.5 C23 21.2 23.2 21 23.5 21 H27.2 C27.5 21 27.7 21.2 27.7 21.5 V23.1 C28.7 21.7 30.3 20.8 32.3 20.8 C35.7 20.8 37.8 23 37.8 26.8 V34.5 C37.8 34.8 37.6 35 37.3 35 H33.3 C33 35 32.8 34.8 32.8 34.5 V27.7 C32.8 25.9 31.9 24.9 30.4 24.9 C28.9 24.9 27.9 26 27.9 27.8 V34.5 C27.9 34.8 27.7 35 27.4 35 H23.5 C23.2 35 23 34.8 23 34.5 V21.5 Z"
                              fill="var(--color-ink)"
                            />
                          </svg>
                        ) : (
                          <svg
                            viewBox="0 0 48 48"
                            fill="none"
                            className="size-[38px] overflow-visible select-none md:size-10 lg:size-12"
                          >
                            <rect
                              x="4"
                              y="4"
                              width="40"
                              height="40"
                              rx="12"
                              fill="var(--color-cream)"
                              stroke="var(--color-ink)"
                              strokeWidth="2.5"
                            />
                            <rect
                              x="12"
                              y="12"
                              width="24"
                              height="24"
                              rx="7"
                              stroke="var(--color-ink)"
                              strokeWidth="2.8"
                            />
                            <circle
                              cx="24"
                              cy="24"
                              r="5.5"
                              stroke="var(--color-ink)"
                              strokeWidth="2.8"
                            />
                            <circle
                              cx="31.2"
                              cy="16.8"
                              r="1.8"
                              fill="var(--color-ink)"
                            />
                          </svg>
                        )}
                      </motion.div>

                      <span className="inline-flex min-h-[26px] items-center rounded-pill bg-cream px-3 py-1 font-body text-[9.5px] font-bold uppercase leading-snug tracking-[0.04em] text-ink md:min-h-[28px] md:px-3.5 lg:min-h-[32px] lg:px-[18px] lg:text-[11px] lg:leading-none lg:tracking-[0.07em]">
                        <span className="xl:hidden">{card.tagCompact}</span>
                        <span className="hidden xl:inline">{card.tagFull}</span>
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-[20px] font-bold leading-[25px] tracking-[-0.02em] text-ink md:text-[21px] md:leading-[26px] lg:mt-6 lg:text-[25px] lg:leading-[31px] xl:text-[28px] xl:leading-[34px] xl:tracking-[-0.025em]">
                      {card.titleLines[0]}
                      <span className="lg:hidden"> </span>
                      <br className="hidden lg:block" />
                      {card.titleLines[1]}
                    </h3>
                  </div>

                  <div className="relative z-10 mt-5 flex flex-1 flex-col justify-between rounded-[20px] bg-cream p-[18px] md:rounded-[22px] lg:mt-6 lg:rounded-[24px] lg:p-6">
                    <p className="font-body text-[13px] leading-[19px] text-muted md:text-[13.5px] md:leading-[20px] lg:text-[15px] lg:leading-[23px]">
                      {card.description}
                    </p>

                    <div className="mt-4 flex flex-col gap-3 xl:mt-6 xl:flex-row xl:items-center xl:justify-between xl:gap-4">
                      <p className="font-body text-[13px] font-bold leading-[18px] text-ink md:text-[13.5px] lg:text-[14px]">
                        {card.handle}
                      </p>

                      <Button
                        href={card.href}
                        external
                        rel="noopener noreferrer me"
                        showArrow
                        ariaLabel={card.ariaLabel}
                        wrapperClassName="w-full xl:w-auto"
                        className="h-[44px] px-5 text-[13.5px] lg:h-[46px] lg:px-6 lg:text-[14px]"
                      >
                        {card.ctaLabel}
                      </Button>
                    </div>
                  </div>
                </motion.div>
              </motion.article>
            ))}
          </div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={revealed ? { opacity: 1, y: 0 } : undefined}
            transition={smooth(0.46, 0.65)}
            className="mt-5 font-body text-[13px] leading-[19px] text-lavender md:mt-6 md:text-[14px] md:leading-[21px] lg:mt-7 lg:text-[15px] lg:leading-[22px]"
          >
            {ABOUT_SOCIAL_HUB_CONTENT.footnote}
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
};

export default AboutSocialHubSection;
