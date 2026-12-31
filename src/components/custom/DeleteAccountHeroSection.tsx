import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router";
import { DELETE_HERO_CONTENT } from "../../interfaces";
import { PairedMascots, SoloMascot } from "../shared";

const EASE_CALM: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Unhurried, playful springs aligned with Alongio landing hero benchmarks.
const SPRING_BOUNCY = {
  type: "spring" as const,
  stiffness: 205,
  damping: 16,
  mass: 0.95,
};

const SPRING_PILL = {
  type: "spring" as const,
  stiffness: 225,
  damping: 16,
  mass: 0.85,
};

const DeleteAccountHeroSection = () => {
  const prefersReducedMotion = useReducedMotion();

  const smooth = (delay: number, duration = 0.72) =>
    prefersReducedMotion
      ? { duration: 0 }
      : { duration, delay, ease: EASE_CALM };

  const bouncy = (delay: number) =>
    prefersReducedMotion ? { duration: 0 } : { ...SPRING_BOUNCY, delay };

  const deletionEmblem = (sizeClass: string) => (
    <motion.svg
      viewBox="0 0 172 172"
      fill="none"
      aria-hidden="true"
      initial={
        prefersReducedMotion ? false : { opacity: 0, scale: 0.84, rotate: -4 }
      }
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      whileHover={prefersReducedMotion ? undefined : { y: -4, rotate: -2 }}
      transition={bouncy(0.32)}
      className={`h-auto shrink-0 overflow-visible select-none ${sizeClass}`}
    >
      <circle cx="86.5" cy="86.5" r="75.5" fill="var(--color-pink)" />
      <rect
        x="42"
        y="37"
        width="88"
        height="99"
        rx="21"
        fill="var(--color-cream)"
        stroke="var(--color-ink)"
        strokeWidth="2.2"
      />
      <rect
        x="78"
        y="55"
        width="17"
        height="6"
        rx="3"
        fill="var(--color-cream)"
        stroke="var(--color-ink)"
        strokeWidth="2.1"
      />
      <rect
        x="60"
        y="61"
        width="53"
        height="5"
        rx="2.5"
        fill="var(--color-ink)"
      />
      <rect
        x="66"
        y="69"
        width="40"
        height="44"
        rx="8"
        fill="var(--color-yellow)"
        stroke="var(--color-ink)"
        strokeWidth="2.3"
      />
      <rect x="78" y="80" width="3" height="21" rx="1.5" fill="var(--color-ink)" />
      <rect x="90" y="80" width="3" height="21" rx="1.5" fill="var(--color-ink)" />
      <motion.path
        initial={
          prefersReducedMotion ? false : { opacity: 0, scale: 0, rotate: -90 }
        }
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={bouncy(0.54)}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        d="M152.2 16.8 C152.2 23.2 155.4 28.4 163.8 28.4 C155.4 28.4 152.2 33.5 152.2 40 C152.2 33.5 149 28.4 140.7 28.4 C149 28.4 152.2 23.2 152.2 16.8 Z"
        fill="var(--color-ink)"
      />
    </motion.svg>
  );

  return (
    <section
      aria-labelledby="delete-account-hero-heading"
      className="relative mx-auto w-full max-w-[1296px] pt-6 pb-8 md:pt-9 md:pb-10 lg:pt-14 lg:pb-12"
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <div className="w-full lg:max-w-[680px] xl:max-w-[716px]">
          <motion.div
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: -10, scale: 0.9 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={bouncy(0.08)}
            className="inline-flex min-h-[32px] items-center rounded-pill bg-pink px-4 font-body text-[11px] font-bold leading-none tracking-[0.06em] text-ink md:min-h-[34px] md:text-[11.5px] lg:min-h-[36px] lg:text-[12px]"
          >
            <span aria-hidden="true" className="mr-2">
              ✦
            </span>
            {DELETE_HERO_CONTENT.eyebrow}
          </motion.div>

          <h1
            id="delete-account-hero-heading"
            className="mt-3.5 font-display text-[36px] font-bold leading-[40px] tracking-[-0.03em] text-ink md:mt-4 md:text-[46px] md:leading-[52px] lg:mt-5 lg:text-[52px] lg:leading-[58px]"
          >
            <span className="block overflow-hidden pb-1.5 -mb-1.5">
              <motion.span
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, y: "105%", rotate: 1.2 }
                }
                animate={{ opacity: 1, y: "0%", rotate: 0 }}
                transition={smooth(0.14, 0.78)}
                className="block origin-left"
              >
                {DELETE_HERO_CONTENT.title}
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={smooth(0.28, 0.72)}
            className="mt-3.5 max-w-[660px] font-body text-[15px] leading-[24px] text-muted md:mt-4 md:text-[16.5px] md:leading-[26px] lg:mt-5 lg:text-[18px] lg:leading-[28px]"
          >
            {DELETE_HERO_CONTENT.lead}
          </motion.p>

          <ul
            aria-label="Account deletion metadata"
            className="mt-4 flex flex-wrap items-center gap-2.5 md:mt-5 lg:mt-6"
          >
            {DELETE_HERO_CONTENT.metaPills.map((pill, index) => {
              const pillClasses = `inline-flex min-h-[34px] items-center rounded-pill bg-cream-warm px-4 font-body text-[12.5px] leading-none text-ink md:min-h-[36px] md:text-[13px] lg:min-h-[38px] lg:text-[13.5px] ${
                pill.isEmphasized ? "font-bold" : "font-medium"
              }`;

              return (
                <motion.li
                  key={pill.id}
                  initial={
                    prefersReducedMotion
                      ? false
                      : {
                          opacity: 0,
                          y: 14,
                          scale: 0.88,
                          rotate: index % 2 === 0 ? -2.5 : 2.5,
                        }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { ...SPRING_PILL, delay: 0.36 + index * 0.08 }
                  }
                >
                  {pill.href ? (
                    <a
                      href={pill.href}
                      className="inline-flex min-h-[44px] items-center rounded-pill"
                    >
                      <span
                        className={`${pillClasses} transition-colors duration-150 ease-enter hover:bg-yellow`}
                      >
                        {pill.label}
                      </span>
                    </a>
                  ) : (
                    <span className={pillClasses}>{pill.label}</span>
                  )}
                </motion.li>
              );
            })}
          </ul>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={smooth(0.5, 0.65)}
            className="mt-4 hidden flex-wrap items-center gap-x-3 gap-y-1 font-body text-[14px] font-medium leading-[20px] text-muted lg:mt-5 lg:flex"
          >
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center rounded-sm transition-colors duration-150 ease-enter hover:text-ink"
            >
              ← Back to Alongio Home
            </Link>
            <span aria-hidden="true" className="opacity-60">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span>Review</span>
              <Link
                to="/privacy"
                className="inline-flex min-h-[44px] items-center rounded-sm font-bold text-ink underline decoration-ink/35 underline-offset-4 transition-colors duration-150 ease-enter hover:decoration-ink"
              >
                Privacy Policy
              </Link>
              <span>or</span>
              <Link
                to="/terms"
                className="inline-flex min-h-[44px] items-center rounded-sm font-bold text-ink underline decoration-ink/35 underline-offset-4 transition-colors duration-150 ease-enter hover:decoration-ink"
              >
                Terms
              </Link>
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={
            prefersReducedMotion ? false : { opacity: 0, y: 26, scale: 0.96 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={smooth(0.22, 0.8)}
          className="relative mt-6 w-full overflow-hidden rounded-[28px] rounded-tr-[64px] bg-indigo px-4 pt-5 pb-4 md:mt-7 md:rounded-[32px] md:rounded-tr-[88px] md:px-9 md:py-8 lg:mt-0 lg:w-[460px] lg:shrink-0 lg:rounded-[36px] lg:rounded-tr-[128px] lg:px-8 lg:pt-12 lg:pb-8 xl:w-[540px] xl:px-9"
        >
          <motion.div
            aria-hidden="true"
            initial={
              prefersReducedMotion
                ? false
                : { scale: 0.55, x: -18, y: -18, opacity: 0 }
            }
            animate={{ scale: 1, x: 0, y: 0, opacity: 1 }}
            transition={bouncy(0.32)}
            className="pointer-events-none absolute -top-[72px] -left-[72px] hidden size-[200px] rounded-full bg-lavender/65 lg:block"
          />
          <motion.div
            aria-hidden="true"
            initial={
              prefersReducedMotion
                ? false
                : { scale: 0.55, x: 20, y: 20, opacity: 0 }
            }
            animate={{ scale: 1, x: 0, y: 0, opacity: 1 }}
            transition={bouncy(0.4)}
            className="pointer-events-none absolute -right-10 -bottom-12 size-[148px] rounded-full bg-yellow/60 md:-right-8 md:-bottom-14 md:size-[190px] lg:-right-12 lg:-bottom-16 lg:size-[224px]"
          />

          <div className="relative z-10 flex items-center justify-around gap-3 md:hidden">
            {deletionEmblem("w-[116px]")}
            <PairedMascots
              animateEntrance
              entranceDelay={0.36}
              className="w-[108px]"
            />
          </div>

          <div className="relative z-10 hidden items-center justify-between gap-6 md:flex lg:hidden">
            {deletionEmblem("w-[144px]")}
            <div className="max-w-[290px] flex-1">
              <p className="font-display text-[24px] font-bold leading-[30px] tracking-[-0.025em] text-ink">
                {DELETE_HERO_CONTENT.stageTitleTablet}
              </p>
              <p className="mt-2 font-body text-[14.5px] leading-[21px] text-ink">
                {DELETE_HERO_CONTENT.stageBodyTablet}
              </p>
            </div>
            <SoloMascot
              animateOnView
              entranceDelay={0.36}
              className="w-[112px] shrink-0"
            />
          </div>

          <div className="relative z-10 hidden items-center justify-center gap-10 lg:flex xl:gap-16">
            {deletionEmblem("w-[152px] xl:w-[172px]")}
            <SoloMascot
              animateOnView
              entranceDelay={0.38}
              className="w-[112px] xl:w-[124px]"
            />
          </div>

          <motion.div
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.94 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={prefersReducedMotion ? undefined : { y: -2 }}
            transition={bouncy(0.48)}
            className="relative z-10 mt-4 md:hidden lg:mt-10 lg:block"
          >
            <div className="flex min-h-[38px] items-center justify-center rounded-pill border-2 border-ink bg-cream px-4 py-2 text-center shadow-sticker-sm lg:min-h-[52px] lg:px-5 lg:shadow-sticker">
              <span className="font-body text-[12px] font-bold leading-snug text-ink lg:hidden">
                {DELETE_HERO_CONTENT.promisePillMobile}
              </span>
              <span className="hidden font-body text-[13px] font-bold leading-snug text-ink lg:inline xl:text-[13.5px]">
                {DELETE_HERO_CONTENT.promisePillDesktop}
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default DeleteAccountHeroSection;
