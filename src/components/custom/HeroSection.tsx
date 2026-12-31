import { motion, useReducedMotion } from "motion/react";
import homeCoupleScreen from "../../assets/images/home-couple.webp";
import { HERO_MODULE_TAGS, SITE_LAUNCH_CONFIG } from "../../interfaces";
import { showToast } from "../../utils";
import { Button, PairedMascots, PhoneMockup } from "../shared";

const EASE_CALM: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Soft, unhurried playful springs aligned with Alongio's tactile motion feel.
const SPRING_BOUNCY = {
  type: "spring" as const,
  stiffness: 210,
  damping: 16,
  mass: 0.95,
};

const SPRING_PILL = {
  type: "spring" as const,
  stiffness: 230,
  damping: 16,
  mass: 0.85,
};

const SPRING_PHONE = {
  type: "spring" as const,
  stiffness: 155,
  damping: 18,
  mass: 1.05,
};

const SPRING_HOVER = {
  type: "spring" as const,
  stiffness: 300,
  damping: 19,
};

const HEADLINE_LINES = [
  "Your plans, diary,",
  "and daily sparks —",
  "solo or in two.",
] as const;

const HeroSection = () => {
  const prefersReducedMotion = useReducedMotion();

  const isExternalCta = SITE_LAUNCH_CONFIG.googlePlayUrl !== null;
  const primaryHref = SITE_LAUNCH_CONFIG.googlePlayUrl ?? undefined;
  const handlePreLaunchCta = () => {
    showToast(SITE_LAUNCH_CONFIG.preLaunchToastMessage);
  };

  const smooth = (delay: number, duration = 0.72) =>
    prefersReducedMotion
      ? { duration: 0 }
      : { duration, delay, ease: EASE_CALM };

  const bouncy = (delay: number) =>
    prefersReducedMotion
      ? { duration: 0 }
      : { ...SPRING_BOUNCY, delay };

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative mx-auto w-full max-w-[1296px] pt-7 pb-6 md:pt-11 md:pb-4 lg:pt-[72px] lg:pb-2"
    >
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between lg:gap-10 xl:gap-[66px]">
        <div className="w-full lg:max-w-[540px] lg:pt-3 xl:max-w-[596px]">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: -10, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={bouncy(0.08)}
            className="inline-flex min-h-[32px] items-center rounded-pill bg-lavender px-4 font-body text-[11.5px] font-bold leading-none text-ink sm:min-h-[36px] sm:px-[18px] sm:text-[12px] lg:min-h-[38px] lg:text-[13px]"
          >
            <motion.span
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { rotate: -90, scale: 0.4 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={bouncy(0.2)}
              className="mr-2 inline-block"
            >
              ✦
            </motion.span>
            <span className="sm:hidden">{SITE_LAUNCH_CONFIG.heroBadgeCompact}</span>
            <span className="hidden sm:inline">{SITE_LAUNCH_CONFIG.heroBadgeDesktop}</span>
          </motion.div>

          <h1
            id="hero-heading"
            className="mt-3 font-display text-[clamp(2rem,9.2vw,2.25rem)] font-bold leading-[1.16] tracking-[-0.03em] text-ink md:mt-4 md:text-[48px] md:leading-[54px] md:tracking-[-0.031em] lg:mt-6 lg:text-[52px] lg:leading-[58px] xl:text-[64px] xl:leading-[69px] xl:tracking-[-0.033em]"
          >
            {HEADLINE_LINES.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-1.5 -mb-1.5">
                <motion.span
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, y: "105%", rotate: 1.5 }
                  }
                  animate={{ opacity: 1, y: "0%", rotate: 0 }}
                  transition={smooth(0.14 + index * 0.11, 0.78)}
                  className="block origin-left"
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={smooth(0.42, 0.75)}
            className="mt-3.5 max-w-[620px] font-body text-[15px] leading-[23px] text-muted md:mt-[18px] md:text-[17px] md:leading-[26px] lg:mt-6 lg:max-w-[528px] lg:text-[19px] lg:leading-[30px]"
          >
            Keep daily routines calm, private moods safe, and small shared moments close — with
            gentle AI reflections that help you grow at your own pace.
          </motion.p>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4 md:mt-7 lg:mt-8 lg:gap-5">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={bouncy(0.5)}
              className="w-full sm:w-auto"
            >
              <Button
                href={primaryHref}
                external={isExternalCta}
                onClick={isExternalCta ? undefined : handlePreLaunchCta}
                showArrow
                persistentPlate
                wrapperClassName="w-full sm:w-auto"
                ariaLabel={
                  isExternalCta
                    ? "Get Alongio on Google Play"
                    : "Coming soon on Google Play"
                }
                className="h-[52px] px-5 text-[14.5px] sm:px-6 md:h-[54px] md:text-[15px] lg:h-[58px] lg:px-[26px] lg:text-[16px]"
              >
                {SITE_LAUNCH_CONFIG.heroPrimaryCtaLabel}
              </Button>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={bouncy(0.6)}
              className="w-full sm:w-auto"
            >
              <Button
                href="#two-modes"
                variant="secondary"
                showArrow
                arrowSymbol="↓"
                wrapperClassName="w-full sm:w-auto"
                className="h-[48px] px-5 text-[14px] sm:px-6 md:h-[54px] md:text-[14.5px] lg:h-[58px] lg:px-[26px] lg:text-[15px]"
              >
                See how it works
              </Button>
            </motion.div>
          </div>

          <ul
            aria-label="Alongio core spaces"
            className="mt-5 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap md:mt-6 lg:mt-10"
          >
            {HERO_MODULE_TAGS.map((tag, index) => (
              <motion.li
                key={tag.id}
                initial={
                  prefersReducedMotion
                    ? false
                    : {
                        opacity: 0,
                        y: 18,
                        scale: 0.8,
                        rotate: index % 2 === 0 ? -4 : 4,
                      }
                }
                animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { ...SPRING_PILL, delay: 0.66 + index * 0.085 }
                }
              >
                <motion.a
                  href={tag.href}
                  whileHover={prefersReducedMotion ? undefined : { y: -3, rotate: index % 2 === 0 ? -1.5 : 1.5 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  transition={SPRING_HOVER}
                  className={`inline-flex h-[34px] w-full items-center justify-center gap-2 rounded-pill px-3 font-body text-[11.5px] font-bold leading-none whitespace-nowrap text-ink min-[375px]:text-[12px] sm:w-auto sm:px-[18px] md:h-[36px] md:text-[12.5px] lg:h-[38px] lg:text-[13px] ${tag.surfaceClass}`}
                >
                  <span aria-hidden="true" className="text-[10px]">
                    {tag.symbol}
                  </span>
                  {tag.label}
                </motion.a>
              </motion.li>
            ))}
          </ul>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={smooth(0.98, 0.65)}
            className="mt-3.5 font-body text-[12.5px] font-medium leading-[18px] text-muted md:mt-[18px] md:text-[13.5px] md:leading-[19px] lg:mt-5 lg:text-[14px]"
          >
            <span className="sm:hidden">Works solo too · Private by default · Optional AI</span>
            <span className="hidden sm:inline">
              Works fully solo · Private by default · Optional AI · Free to start
            </span>
          </motion.p>
        </div>

        <div className="relative mx-auto mt-[82px] w-full max-w-[390px] md:mt-10 md:max-w-[704px] lg:mx-0 lg:mt-0 lg:w-[490px] lg:max-w-none lg:shrink-0 xl:w-[604px]">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 36, scale: 0.93 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={smooth(0.18, 0.88)}
            aria-hidden="true"
            className="relative h-[520px] w-full overflow-hidden rounded-t-[170px] rounded-b-[36px] bg-indigo md:h-[550px] md:rounded-t-[280px] md:rounded-b-[44px] lg:h-[620px] lg:rounded-b-[48px] xl:h-[660px]"
          >
            <div className="md:hidden">
              <motion.div
                initial={prefersReducedMotion ? false : { scale: 0.5, x: 20, y: -20, opacity: 0 }}
                animate={{ scale: 1, x: 0, y: 0, opacity: 1 }}
                transition={bouncy(0.4)}
                className="absolute -top-[52px] -right-[48px] size-[190px] rounded-full bg-yellow/90"
              />
              <motion.div
                initial={prefersReducedMotion ? false : { scale: 0.55, x: -20, y: 20, opacity: 0 }}
                animate={{ scale: 1, x: 0, y: 0, opacity: 1 }}
                transition={bouncy(0.48)}
                className="absolute -bottom-[68px] -left-[52px] size-[190px] rounded-full bg-cream/85"
              />
              <motion.div
                initial={prefersReducedMotion ? false : { scale: 0.55, x: 20, y: 20, opacity: 0 }}
                animate={{ scale: 1, x: 0, y: 0, opacity: 1 }}
                transition={bouncy(0.54)}
                className="absolute -right-[42px] -bottom-[54px] size-[175px] rounded-full bg-pink/82"
              />
            </div>

            <div className="hidden md:block lg:hidden">
              <motion.div
                initial={prefersReducedMotion ? false : { scale: 0.5, x: 24, y: -24, opacity: 0 }}
                animate={{ scale: 1, x: 0, y: 0, opacity: 1 }}
                transition={bouncy(0.42)}
                className="absolute -top-[74px] -right-[44px] size-[250px] rounded-full bg-yellow/92"
              />
              <motion.div
                initial={prefersReducedMotion ? false : { scale: 0.5, x: -24, y: 24, opacity: 0 }}
                animate={{ scale: 1, x: 0, y: 0, opacity: 1 }}
                transition={bouncy(0.48)}
                className="absolute -bottom-[86px] -left-[68px] size-[250px] rounded-full bg-cream/88"
              />
              <motion.div
                initial={prefersReducedMotion ? false : { scale: 0.5, x: 24, y: 24, opacity: 0 }}
                animate={{ scale: 1, x: 0, y: 0, opacity: 1 }}
                transition={bouncy(0.54)}
                className="absolute -right-[48px] -bottom-[72px] size-[240px] rounded-full bg-pink/82"
              />
            </div>

            <div className="hidden lg:block">
              <motion.div
                initial={prefersReducedMotion ? false : { scale: 0.55, x: 28, y: -28, opacity: 0 }}
                animate={{ scale: 1, x: 0, y: 0, opacity: 1 }}
                transition={bouncy(0.42)}
                className="absolute -top-[80px] left-[300px] size-[280px] rounded-full bg-yellow xl:left-[370px] xl:size-[320px]"
              />
              <motion.div
                initial={prefersReducedMotion ? false : { scale: 0.65, x: -24, y: 24, opacity: 0 }}
                animate={{ scale: 1, x: 0, y: 0, opacity: 1 }}
                transition={bouncy(0.52)}
                className="absolute -left-[90px] top-[460px] h-[220px] w-[260px] rounded-full bg-cream/92 xl:top-[490px] xl:h-[240px] xl:w-[300px]"
              />
              <motion.div
                initial={prefersReducedMotion ? false : { scale: 0.6, x: 24, y: 24, opacity: 0 }}
                animate={{ scale: 1, x: 0, y: 0, opacity: 1 }}
                transition={bouncy(0.58)}
                className="absolute left-[340px] top-[445px] size-[230px] rounded-full bg-pink/85 xl:left-[420px] xl:top-[470px] xl:size-[260px]"
              />
            </div>
          </motion.div>

          <div className="absolute -top-[68px] left-1/2 z-20 -translate-x-1/2 md:left-6 md:top-5 md:translate-x-0 lg:-left-6 lg:top-6 xl:-left-10 xl:top-[27px]">
            <PairedMascots
              animateEntrance
              entranceDelay={0.5}
              className="w-[126px] md:w-[150px] lg:w-[156px] xl:w-[188px]"
            />
          </div>

          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 44, scale: 0.91, rotate: -2.2 }
            }
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { ...SPRING_PHONE, delay: 0.28 }
            }
            className="absolute top-[22px] left-1/2 z-10 -translate-x-1/2 md:-top-3"
          >
            <PhoneMockup
              src={homeCoupleScreen}
              alt="Alongio app Couple Mode home screen featuring Tiny Planner, Heart Diary, Little Sparks, and a shared Dinner together reminder"
              width={780}
              height={1792}
              priority
              className="h-[444px] w-[210px] md:h-[518px] md:w-[234px] lg:h-[578px] lg:w-[258px] xl:h-[626px] xl:w-[280px]"
            />
          </motion.div>

          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, x: 20, y: -12, scale: 0.78, rotate: -8 }
            }
            animate={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
            transition={bouncy(0.68)}
            className="absolute top-[42px] -right-1 z-20 md:hidden"
          >
            <motion.div
              initial={{ rotate: -3 }}
              whileHover={prefersReducedMotion ? undefined : { y: -3, rotate: 0 }}
              transition={SPRING_HOVER}
              className="flex items-center gap-2 rounded-[16px] bg-yellow px-2.5 py-2"
            >
              <span
                aria-hidden="true"
                className="flex size-7 shrink-0 items-center justify-center rounded-md bg-green font-body text-[13px] font-bold text-ink"
              >
                ✓
              </span>
              <div className="min-w-0">
                <p className="font-display text-[12px] font-bold leading-tight text-ink">
                  Dinner together
                </p>
                <p className="mt-0.5 font-body text-[10px] font-medium leading-tight text-ink">
                  7:00 PM · Shared
                </p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, x: -20, y: 12, scale: 0.78, rotate: 8 }
            }
            animate={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
            transition={bouncy(0.8)}
            className="absolute bottom-[98px] -left-1 z-20 md:hidden"
          >
            <motion.div
              initial={{ rotate: 2.5 }}
              whileHover={prefersReducedMotion ? undefined : { y: -3, rotate: 0 }}
              transition={SPRING_HOVER}
              className="flex items-center gap-2 rounded-[16px] bg-pink px-2.5 py-2"
            >
              <span
                aria-hidden="true"
                className="flex size-7 shrink-0 items-center justify-center rounded-full bg-cream font-body text-[13px] font-bold text-ink"
              >
                ♡
              </span>
              <div className="min-w-0">
                <p className="font-display text-[12px] font-bold leading-tight text-ink">
                  Tender mood
                </p>
                <p className="mt-0.5 font-body text-[10px] font-medium leading-tight text-ink">
                  Private by default
                </p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, x: 20, y: 14, scale: 0.78, rotate: -6 }
            }
            animate={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
            transition={bouncy(0.92)}
            className="absolute -right-1 bottom-[20px] z-20 md:hidden"
          >
            <motion.div
              initial={{ rotate: 1.8 }}
              whileHover={prefersReducedMotion ? undefined : { y: -3, rotate: 0 }}
              transition={SPRING_HOVER}
              className="flex items-center gap-2 rounded-[16px] bg-green px-2.5 py-2"
            >
              <span
                aria-hidden="true"
                className="flex size-7 shrink-0 items-center justify-center rounded-md bg-yellow font-body text-[13px] font-bold text-ink"
              >
                ✦
              </span>
              <div className="min-w-0">
                <p className="font-display text-[12px] font-bold leading-tight text-ink">
                  Warm Reflection
                </p>
                <p className="mt-0.5 font-body text-[10px] font-medium leading-tight text-ink">
                  Listens gently
                </p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, x: 28, y: -14, scale: 0.76, rotate: -10 }
            }
            animate={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
            transition={bouncy(0.72)}
            className="absolute top-[60px] right-0.5 z-20 hidden md:block lg:top-[64px] lg:-right-4 xl:top-[68px] xl:-right-10"
          >
            <motion.div
              initial={{ rotate: -3 }}
              whileHover={prefersReducedMotion ? undefined : { y: -5, rotate: 0, scale: 1.02 }}
              transition={SPRING_HOVER}
              className="flex h-[82px] w-[214px] items-center gap-2.5 rounded-[20px] bg-yellow px-3.5 lg:w-[228px] lg:rounded-[22px] xl:w-[244px] xl:gap-3"
            >
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-cream font-body text-[16px] font-bold text-ink lg:size-[38px] lg:rounded-md lg:bg-green lg:text-[18px]"
              >
                ✓
              </span>
              <div className="min-w-0">
                <p className="font-display text-[14px] font-bold leading-tight text-ink lg:text-[16px]">
                  Dinner together
                </p>
                <p className="mt-1 font-body text-[12px] font-medium leading-tight text-ink lg:text-[13px]">
                  <span className="lg:hidden">7:00 PM · Shared</span>
                  <span className="hidden lg:inline">7:00 PM · Shared plan</span>
                </p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, x: -28, y: 16, scale: 0.76, rotate: 10 }
            }
            animate={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
            transition={bouncy(0.88)}
            className="absolute top-[370px] left-2.5 z-20 hidden md:block lg:top-[395px] lg:-left-8 xl:top-[420px] xl:-left-14"
          >
            <motion.div
              initial={{ rotate: 2.5 }}
              whileHover={prefersReducedMotion ? undefined : { y: -5, rotate: 0, scale: 1.02 }}
              transition={SPRING_HOVER}
              className="flex h-[82px] w-[206px] items-center gap-2.5 rounded-[20px] bg-pink px-3.5 lg:w-[220px] lg:rounded-[22px] xl:w-[236px] xl:gap-3"
            >
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-cream font-body text-[17px] font-bold text-ink lg:size-[38px] lg:text-[19px]"
              >
                ♡
              </span>
              <div className="min-w-0">
                <p className="font-display text-[14px] font-bold leading-tight text-ink lg:text-[16px]">
                  Tender mood
                </p>
                <p className="mt-1 font-body text-[12px] font-medium leading-tight text-ink lg:text-[13px]">
                  Private by default
                </p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, x: 28, y: 18, scale: 0.76, rotate: -9 }
            }
            animate={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
            transition={bouncy(1.04)}
            className="absolute top-[424px] -right-2.5 z-20 hidden md:block lg:top-[465px] lg:-right-6 xl:top-[491px] xl:-right-12"
          >
            <motion.div
              initial={{ rotate: 2.2 }}
              whileHover={prefersReducedMotion ? undefined : { y: -5, rotate: 0, scale: 1.02 }}
              transition={SPRING_HOVER}
              className="flex h-[84px] w-[232px] items-center gap-2.5 rounded-[20px] bg-green px-3.5 lg:h-[86px] lg:w-[250px] lg:rounded-[22px] xl:w-[266px] xl:gap-3"
            >
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-cream font-body text-[17px] font-bold text-ink lg:size-10 lg:rounded-md lg:bg-yellow lg:text-[20px]"
              >
                ✦
              </span>
              <div className="min-w-0">
                <p className="font-display text-[14px] font-bold leading-tight text-ink lg:text-[15.5px]">
                  <span className="lg:hidden">Warm Reflection</span>
                  <span className="hidden lg:inline">Warm Spark Reflection</span>
                </p>
                <p className="mt-1 font-body text-[10.5px] font-medium leading-tight text-ink lg:text-[12.5px]">
                  Listens gently, never lectures
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="mt-4 flex justify-center lg:mt-3"
      >
        <svg
          viewBox="0 0 520 156"
          fill="none"
          className="h-auto w-[190px] sm:w-[240px] md:w-[340px] lg:w-[520px]"
        >
          <defs>
            <mask id="hero-ribbon-reveal">
              <motion.path
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.95, delay: 1.05, ease: EASE_CALM }
                }
                d="M485.33 10.4 C416 104 121.33 52 34.67 145.6"
                stroke="white"
                strokeWidth="8"
                strokeLinecap="round"
              />
            </mask>
          </defs>
          <path
            d="M485.33 10.4 C416 104 121.33 52 34.67 145.6"
            stroke="var(--color-ink)"
            strokeOpacity="0.22"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeDasharray="7.8 7.8"
            mask="url(#hero-ribbon-reveal)"
          />
          <motion.circle
            initial={prefersReducedMotion ? false : { scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={bouncy(1.42)}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            cx="260"
            cy="78"
            r="6.07"
            fill="var(--color-yellow)"
            stroke="var(--color-ink)"
            strokeWidth="1.75"
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
