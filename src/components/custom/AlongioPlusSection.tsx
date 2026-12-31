import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import plusIdrScreen from "../../assets/images/alongio-plus-idr.webp";
import plusUsdScreen from "../../assets/images/alongio-plus-usd.webp";
import {
  FREE_PLAN_FEATURES,
  PLUS_OFFERS,
  PLUS_PLAN_FEATURES,
  type PlusCurrencyCode,
} from "../../interfaces";
import { detectPlusCurrency } from "../../utils";
import { PhoneMockup } from "../shared";

const EASE_CALM: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Unhurried, playful springs aligned with Alongio landing section benchmarks.
const SPRING_BOUNCY = {
  type: "spring" as const,
  stiffness: 205,
  damping: 16,
  mass: 0.95,
};

const SPRING_PILL = {
  type: "spring" as const,
  stiffness: 240,
  damping: 20,
  mass: 0.85,
};

const SPRING_PHONE = {
  type: "spring" as const,
  stiffness: 165,
  damping: 18,
  mass: 1.02,
};

const SPRING_HOVER = {
  type: "spring" as const,
  stiffness: 280,
  damping: 18,
};

const CURRENCY_OPTIONS: readonly PlusCurrencyCode[] = ["USD", "IDR"];

const PLUS_SCREENS: Record<PlusCurrencyCode, string> = {
  USD: plusUsdScreen,
  IDR: plusIdrScreen,
};

const VIEWPORT_ONCE = { once: true, amount: "some" } as const;

const AlongioPlusSection = () => {
  const [currency, setCurrency] = useState<PlusCurrencyCode>(() =>
    typeof window === "undefined" ? "USD" : detectPlusCurrency(),
  );

  const prefersReducedMotion = useReducedMotion();

  const offer = PLUS_OFFERS[currency];
  const activeScreen = PLUS_SCREENS[currency];

  const smooth = (delay: number, duration = 0.72) =>
    prefersReducedMotion
      ? { duration: 0 }
      : { duration, delay, ease: EASE_CALM };

  const bouncy = (delay: number) =>
    prefersReducedMotion ? { duration: 0 } : { ...SPRING_BOUNCY, delay };

  return (
    <section
      id="plus"
      aria-labelledby="plus-heading"
      className="relative mx-auto mt-10 w-full max-w-[1296px] scroll-mt-24 pb-2 md:mt-12 md:pb-3 lg:mt-[96px] lg:pb-4"
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between lg:gap-8">
        <div className="max-w-[760px]">
          <motion.h2
            id="plus-heading"
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="font-display text-[31px] font-bold leading-[36px] tracking-[-0.032em] text-ink md:text-[40px] md:leading-[46px] md:tracking-[-0.03em] lg:text-[44px] lg:leading-[50px] xl:text-[48px] xl:leading-[54px]"
          >
            <span className="block overflow-hidden pb-1.5 -mb-1.5">
              <motion.span
                variants={{
                  hidden: { opacity: 0, y: "105%", rotate: 1 },
                  visible: {
                    opacity: 1,
                    y: "0%",
                    rotate: 0,
                    transition: smooth(0.08, 0.76),
                  },
                }}
                className="inline-block origin-left"
              >
                Free every day.{" "}
                <br className="sm:hidden" />
                One plan for two.
              </motion.span>
            </span>
          </motion.h2>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={smooth(0.2, 0.68)}
            className="mt-2.5 max-w-[680px] font-body text-[14px] leading-[21px] text-muted md:mt-2.5 md:text-[16px] md:leading-[24px] xl:mt-3.5 xl:text-[18px] xl:leading-[27px]"
          >
            <span className="sm:hidden">
              The essentials stay free forever. One Plus plan unlocks both
              connected partners.
            </span>
            <span className="hidden sm:inline">
              The essentials stay free forever. When you upgrade to Alongio
              Plus, one subscription unlocks both connected partners.
            </span>
          </motion.p>
        </div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={smooth(0.24, 0.68)}
          className="flex flex-col gap-3 md:flex-row md:items-center md:gap-4 lg:mt-2 lg:shrink-0 lg:flex-col lg:items-end lg:gap-3"
        >
          <div
            role="group"
            aria-label="Choose pricing currency"
            className="grid w-full grid-cols-2 rounded-pill bg-lavender p-1 md:w-[344px] xl:w-[356px] xl:p-[5px]"
          >
            {CURRENCY_OPTIONS.map((code) => {
              const isActive = currency === code;

              return (
                <button
                  key={code}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setCurrency(code)}
                  className="relative flex min-h-[44px] cursor-pointer items-center justify-center rounded-pill px-3 font-body text-[12px] font-bold leading-none whitespace-nowrap text-ink sm:text-[12.5px] md:text-[13.5px] xl:text-[14px]"
                >
                  {isActive && (
                    <motion.span
                      layoutId="plus-region-pill"
                      transition={
                        prefersReducedMotion ? { duration: 0 } : SPRING_PILL
                      }
                      style={{ borderRadius: 999 }}
                      className="absolute inset-0 bg-yellow"
                    />
                  )}
                  <span className="relative z-10">
                    {PLUS_OFFERS[code].regionLabel}
                  </span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={currency}
              aria-live="polite"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.2, ease: EASE_CALM }
              }
              className="hidden font-body text-[12.5px] font-medium leading-snug text-muted md:block lg:text-right xl:text-[13px]"
            >
              <span className="lg:hidden">{offer.otherRegionNoteTablet}</span>
              <span className="hidden lg:inline">
                {offer.otherRegionNoteDesktop}
              </span>
            </motion.p>
          </AnimatePresence>
        </motion.div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 md:mt-6 md:gap-[22px] xl:mt-7 xl:grid-cols-[440px_minmax(0,1fr)] xl:gap-7 min-[1400px]:grid-cols-[520px_minmax(0,1fr)] min-[1400px]:gap-9">
        <motion.article
          initial={prefersReducedMotion ? false : { opacity: 0, y: 26, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={smooth(0.14, 0.74)}
          className="flex"
        >
          <motion.div
            whileHover={prefersReducedMotion ? undefined : { y: -4 }}
            transition={SPRING_HOVER}
            className="flex w-full flex-col rounded-[28px] bg-lavender p-[22px] text-ink md:rounded-[34px] md:p-[30px] xl:rounded-[40px] xl:p-8 min-[1400px]:p-9"
          >
            <div className="flex items-start justify-between gap-4 xl:block">
              <div>
                <span className="inline-flex h-[26px] items-center rounded-pill bg-cream px-3 font-body text-[10px] font-bold uppercase leading-none tracking-[0.06em] text-ink md:h-7 md:px-3.5 md:text-[10.5px] xl:h-8 xl:px-5 xl:text-[11px] xl:tracking-[0.08em]">
                  Free Forever
                </span>

                <h3 className="mt-2.5 font-display text-[24px] font-bold leading-[30px] tracking-[-0.02em] text-ink md:mt-3 md:text-[28px] md:leading-[34px] xl:mt-4 xl:text-[32px] xl:leading-[40px]">
                  Alongio Free
                </h3>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={currency}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.2, ease: EASE_CALM }
                  }
                  className="shrink-0 font-display text-[32px] font-bold leading-none tracking-[-0.03em] text-ink sm:text-[36px] md:text-[44px] xl:mt-1.5 xl:text-[48px] xl:leading-[58px]"
                >
                  {offer.freePrice}
                </motion.p>
              </AnimatePresence>
            </div>

            <p className="mt-2 max-w-[560px] font-body text-[13.5px] leading-[19px] text-ink md:mt-2.5 md:text-[14.5px] md:leading-[21px] xl:mt-2.5 xl:text-[15px] xl:leading-[22px]">
              Everything you need for daily planning, journaling, and sparks.
            </p>

            <div
              aria-hidden="true"
              className="my-6 hidden h-[1.5px] w-full bg-ink/12 xl:block"
            />

            <ul className="mt-4 grid grid-cols-1 gap-3 md:mt-5 md:grid-cols-2 md:gap-x-6 md:gap-y-3.5 xl:mt-0 xl:grid-cols-1 xl:gap-y-4">
              {FREE_PLAN_FEATURES.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start gap-2.5 font-body text-[13px] font-medium leading-[19px] text-ink md:text-[14px] md:leading-[20px] xl:gap-3 xl:text-[15.5px] xl:leading-[22px] min-[1400px]:text-[16px]"
                >
                  <span aria-hidden="true" className="shrink-0 font-bold">
                    ✓
                  </span>
                  <span>
                    {item.labelCompact ? (
                      <>
                        <span className="xl:hidden">{item.labelCompact}</span>
                        <span className="hidden xl:inline">
                          {item.labelDesktop}
                        </span>
                      </>
                    ) : (
                      item.labelDesktop
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.article>

        <motion.article
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={smooth(0.24, 0.76)}
          className="flex"
        >
          <motion.div
            whileHover={prefersReducedMotion ? undefined : { y: -4 }}
            transition={SPRING_HOVER}
            className="relative flex w-full flex-col overflow-hidden rounded-[28px] bg-indigo p-[22px] text-ink md:rounded-[34px] md:p-[30px] xl:rounded-[40px] xl:p-8 min-[1400px]:p-9"
          >
            <motion.div
              aria-hidden="true"
              initial={
                prefersReducedMotion
                  ? false
                  : { scale: 0.55, x: 24, y: -24, opacity: 0 }
              }
              whileInView={{ scale: 1, x: 0, y: 0, opacity: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={bouncy(0.28)}
              className="pointer-events-none absolute -top-[50px] -right-[52px] size-[200px] rounded-full bg-yellow/25 md:-top-[80px] md:-right-[36px] md:size-[280px] xl:-top-[90px] xl:-right-[80px] xl:size-[340px] xl:bg-yellow"
            />
            <motion.div
              aria-hidden="true"
              initial={
                prefersReducedMotion
                  ? false
                  : { scale: 0.55, x: -20, y: 20, opacity: 0 }
              }
              whileInView={{ scale: 1, x: 0, y: 0, opacity: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={bouncy(0.36)}
              className="pointer-events-none absolute -bottom-[44px] -left-[70px] hidden size-[240px] rounded-full bg-pink/25 md:block xl:left-auto xl:-right-[60px] xl:-bottom-[84px] xl:size-[260px] xl:bg-pink/60"
            />

            <div className="relative z-10 grid grid-cols-1 gap-7 md:grid-cols-[minmax(0,1fr)_196px] md:items-center md:gap-6 lg:grid-cols-[minmax(0,1fr)_212px] lg:gap-8 xl:grid-cols-[minmax(0,1fr)_198px] xl:gap-6 min-[1400px]:grid-cols-[428px_212px] min-[1400px]:justify-between min-[1400px]:gap-7">
              <div className="min-w-0">
                <span className="inline-flex h-7 items-center gap-1.5 rounded-pill bg-yellow px-3.5 font-body text-[10.5px] font-bold uppercase leading-none tracking-[0.06em] text-ink md:h-[30px] md:px-4 md:text-[11.5px] xl:h-[34px] xl:px-[18px] xl:text-[12px] xl:tracking-[0.075em]">
                  <span aria-hidden="true">✦</span>
                  <span>One Plan for Two</span>
                </span>

                <h3 className="mt-2.5 font-display text-[28px] font-bold leading-[34px] tracking-[-0.02em] text-ink md:mt-3 md:text-[32px] md:leading-[38px] xl:mt-4 xl:text-[34px] xl:leading-[42px]">
                  Alongio Plus
                </h3>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={currency}
                    aria-live="polite"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -8 }
                    }
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.22, ease: EASE_CALM }
                    }
                  >
                    <p className="mt-1 font-display text-[34px] font-bold leading-[44px] tracking-[-0.03em] text-ink sm:text-[38px] sm:leading-[48px] md:text-[44px] md:leading-[50px] xl:text-[44px] xl:leading-[54px] min-[1400px]:text-[48px] min-[1400px]:leading-[58px]">
                      {offer.yearlyShort}
                    </p>

                    <p className="mt-1.5 font-body text-[12.5px] font-bold leading-[18px] text-ink md:mt-2 md:text-[13px] xl:mt-1 xl:text-[13.5px] min-[1400px]:text-[14px]">
                      <span className="md:hidden">{offer.sublineMobile}</span>
                      <span className="hidden md:inline">
                        {offer.sublineDesktop}
                      </span>
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-4 md:mt-5 xl:mt-5 xl:rounded-[26px] xl:bg-cream xl:px-5 xl:py-[22px] min-[1400px]:px-6">
                  <ul className="space-y-2.5 md:space-y-3.5 xl:space-y-[18px]">
                    {PLUS_PLAN_FEATURES.map((item) => (
                      <li
                        key={item.id}
                        className={`flex items-start gap-2.5 font-body text-[13px] leading-[19px] text-ink md:text-[14px] md:leading-[20px] xl:text-[14.5px] xl:leading-[20px] min-[1400px]:text-[15px] ${
                          item.emphasized ? "font-bold" : "font-medium"
                        }`}
                      >
                        <span aria-hidden="true" className="shrink-0 font-bold">
                          ✓
                        </span>
                        <span>
                          {item.labelCompact ? (
                            <>
                              <span className="md:hidden">
                                {item.labelCompact}
                              </span>
                              <span className="hidden md:inline">
                                {item.labelDesktop}
                              </span>
                            </>
                          ) : (
                            item.labelDesktop
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, y: 28, scale: 0.93, rotate: 1.5 }
                }
                whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { ...SPRING_PHONE, delay: 0.3 }
                }
                className="flex justify-center md:justify-end"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={currency}
                    initial={
                      prefersReducedMotion
                        ? false
                        : { opacity: 0, y: 8, scale: 0.97 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -8, scale: 0.97 }
                    }
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.24, ease: EASE_CALM }
                    }
                  >
                    <PhoneMockup
                      src={activeScreen}
                      alt={offer.screenAlt}
                      width={780}
                      height={1840}
                      className="h-[398px] w-[184px] md:h-[444px] md:w-[196px] lg:h-[480px] lg:w-[212px] xl:h-[462px] xl:w-[198px] min-[1400px]:h-[492px] min-[1400px]:w-[212px]"
                      frameClassName="rounded-[26px] p-[5.5px] md:rounded-[28px] md:p-[6px] xl:rounded-[38px] xl:p-[7px] min-[1400px]:rounded-[40px] min-[1400px]:p-2"
                      viewportClassName="rounded-[20.5px] md:rounded-[22px] xl:rounded-[31px] min-[1400px]:rounded-[32px]"
                      silhouetteClassName="translate-x-[8px] translate-y-[10px] rounded-[26px] md:translate-x-[9px] md:translate-y-[11px] md:rounded-[28px] xl:rounded-[38px] min-[1400px]:translate-x-[10px] min-[1400px]:translate-y-[12px] min-[1400px]:rounded-[40px]"
                    />
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>
          </motion.div>
        </motion.article>
      </div>

      <motion.p
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={smooth(0.36, 0.6)}
        className="mt-4 font-body text-[12px] leading-[17px] text-muted md:mt-5 md:text-[13px] xl:mt-[22px] xl:text-[13.5px]"
      >
        Indicative launch pricing. Final prices follow your local Google Play or
        App Store billing currency.
      </motion.p>
    </section>
  );
};

export default AlongioPlusSection;
