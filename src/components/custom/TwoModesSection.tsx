import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import coupleSpaceScreen from "../../assets/images/couple-space.webp";
import homePersonalScreen from "../../assets/images/home-personal.webp";
import {
  TWO_MODES_CARDS,
  TWO_MODES_PRIVACY_NOTE,
  type ModeKey,
} from "../../interfaces";
import { PairedMascots, PhoneMockup, SoloMascot } from "../shared";

const EASE_CALM: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Unhurried, bouncy springs matching HeroSection & Navbar motion benchmarks.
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

const SPRING_CARD = {
  type: "spring" as const,
  stiffness: 200,
  damping: 19,
  mass: 0.95,
};

const SPRING_PHONE = {
  type: "spring" as const,
  stiffness: 165,
  damping: 18,
  mass: 1.02,
};

const SPRING_LOCK_HOVER = {
  type: "spring" as const,
  stiffness: 290,
  damping: 15,
};

const LOCK_WIGGLE_VARIANTS = {
  rest: { rotate: 0, scale: 1 },
  hover: { rotate: -8, scale: 1.08, transition: SPRING_LOCK_HOVER },
};

const MODE_SCREENS: Record<ModeKey, { src: string; width: number; height: number }> = {
  personal: { src: homePersonalScreen, width: 780, height: 1792 },
  couple: { src: coupleSpaceScreen, width: 780, height: 1688 },
};

const VIEWPORT_ONCE = { once: true, amount: "some" } as const;

const TwoModesSection = () => {
  const [activeMode, setActiveMode] = useState<ModeKey>("couple");

  const prefersReducedMotion = useReducedMotion();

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
      id="two-modes"
      aria-labelledby="two-modes-heading"
      className="relative mx-auto mt-3 w-full max-w-[1296px] scroll-mt-24 pb-6 md:mt-0 md:pb-4 lg:pb-2"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={smooth(0.04, 0.8)}
        className="relative overflow-hidden rounded-[32px] bg-lavender px-5 pt-7 pb-6 md:rounded-[40px] md:px-7 md:pt-9 md:pb-7 lg:rounded-[48px] lg:px-10 lg:pt-11 lg:pb-8 xl:px-14 xl:pt-[52px] xl:pb-7"
      >
        <motion.div
          aria-hidden="true"
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.55, x: 24, y: -24 }}
          whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={bouncy(0.22)}
          className="pointer-events-none absolute -top-[60px] -right-[62px] size-[200px] rounded-full bg-yellow/35 md:-top-[100px] md:-right-[96px] md:size-[300px] xl:-top-[120px] xl:-right-[104px] xl:size-[380px] xl:bg-yellow/45"
        />
        <motion.div
          aria-hidden="true"
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.55, x: -24, y: 24 }}
          whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={bouncy(0.32)}
          className="pointer-events-none absolute bottom-[300px] -left-[70px] size-[200px] rounded-full bg-pink/30 md:bottom-[168px] md:-left-[90px] md:size-[280px] xl:-bottom-[140px] xl:-left-[100px] xl:size-[360px] xl:bg-pink/25"
        />

        <div className="relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between lg:gap-8">
            <div className="max-w-[620px]">
              <motion.h2
                id="two-modes-heading"
                initial={prefersReducedMotion ? false : "hidden"}
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                className="font-display text-[30px] font-bold leading-[35px] tracking-[-0.033em] text-ink md:text-[36px] md:leading-[42px] md:tracking-[-0.03em] lg:text-[44px] lg:leading-[50px]"
              >
                <span className="inline-block overflow-hidden pb-1 -mb-1">
                  <motion.span
                    variants={{
                      hidden: { opacity: 0, y: "105%", rotate: 1.2 },
                      visible: { opacity: 1, y: "0%", rotate: 0, transition: smooth(0.1, 0.74) },
                    }}
                    className="inline-block origin-left"
                  >
                    Works solo.
                  </motion.span>
                </span>{" "}
                <br className="sm:hidden" />
                <span className="inline-block overflow-hidden pb-1 -mb-1">
                  <motion.span
                    variants={{
                      hidden: { opacity: 0, y: "105%", rotate: 1.2 },
                      visible: { opacity: 1, y: "0%", rotate: 0, transition: smooth(0.2, 0.74) },
                    }}
                    className="inline-block origin-left"
                  >
                    Shines in two.
                  </motion.span>
                </span>
              </motion.h2>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={smooth(0.26, 0.72)}
                className="mt-2.5 font-body text-[14px] leading-[21px] text-ink md:max-w-[600px] md:text-[15.5px] md:leading-[23px] lg:max-w-[620px] lg:text-[17px] lg:leading-[26px]"
              >
                Switch between Personal Mode and Couple Mode in one tap — without losing your
                private corner.
              </motion.p>
            </div>

            <motion.div
              role="group"
              aria-label="Highlight Personal Mode or Couple Mode"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={bouncy(0.28)}
              className="mt-4 grid w-full grid-cols-2 rounded-pill bg-cream p-1 md:mt-[18px] md:w-[340px] lg:mt-2 lg:shrink-0 lg:p-[5px]"
            >
              {TWO_MODES_CARDS.map((mode) => {
                const isActive = activeMode === mode.id;

                return (
                  <button
                    key={mode.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveMode(mode.id)}
                    className="relative flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-pill px-3 font-body text-[12.5px] font-bold leading-none whitespace-nowrap text-ink md:text-[13.5px] lg:min-h-[46px] lg:text-[14px]"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="two-modes-active-pill"
                        aria-hidden="true"
                        transition={prefersReducedMotion ? { duration: 0 } : SPRING_PILL}
                        style={{ borderRadius: 999 }}
                        className="pointer-events-none absolute inset-0 bg-yellow"
                      />
                    )}
                    <span className="relative z-10">{mode.tabLabel}</span>
                    {mode.tabSymbol && (
                      <span aria-hidden="true" className="relative z-10 text-[12px]">
                        {mode.tabSymbol}
                      </span>
                    )}
                  </button>
                );
              })}
            </motion.div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:mt-[22px] md:grid-cols-2 md:gap-6 lg:mt-6 xl:gap-8">
            {TWO_MODES_CARDS.map((card, index) => {
              const isActive = activeMode === card.id;
              const isPersonal = card.id === "personal";
              const screen = MODE_SCREENS[card.id];

              return (
                <motion.div
                  key={card.id}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, y: 28, scale: 0.96 }
                  }
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={VIEWPORT_ONCE}
                  transition={smooth(0.18 + index * 0.12, 0.74)}
                >
                  <motion.article
                    data-active={isActive ? "true" : "false"}
                    onClick={() => setActiveMode(card.id)}
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : {
                            y: isActive ? -3 : 0,
                            scale: isActive ? 1 : 0.992,
                          }
                    }
                    whileHover={
                      prefersReducedMotion
                        ? undefined
                        : { y: isActive ? -5 : -2 }
                    }
                    transition={SPRING_CARD}
                    className={`relative flex h-full cursor-pointer flex-col overflow-hidden rounded-[24px] bg-cream px-[18px] pt-5 pb-6 transition-[border-color,box-shadow,opacity] duration-200 ease-enter md:rounded-[28px] md:px-[22px] md:pt-[22px] md:pb-6 xl:min-h-[484px] xl:flex-row xl:items-stretch xl:justify-between xl:gap-5 xl:rounded-[32px] xl:px-7 xl:pt-7 xl:pb-5 ${
                      isActive
                        ? "border-2 border-ink opacity-100 shadow-sticker-sm"
                        : "border-2 border-transparent opacity-100 md:opacity-90 md:hover:opacity-100"
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -right-12 -bottom-12 size-[210px] rounded-full md:right-auto md:-left-10 md:size-[200px] xl:-bottom-[80px] xl:-left-[50px] xl:size-[226px] ${card.accentSurfaceClass}`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-10 -left-14 size-[140px] rounded-full bg-yellow/28 md:hidden"
                    />

                    <div className="relative z-10 flex flex-1 flex-col xl:max-w-[262px] xl:justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span
                            className={`inline-flex h-[26px] items-center rounded-pill px-3.5 font-body text-[10px] font-bold uppercase leading-none tracking-[0.07em] text-ink md:h-7 md:text-[10.5px] xl:h-8 xl:px-4 xl:text-[11px] ${card.badgeSurfaceClass}`}
                          >
                            {card.badgeLabel}
                          </span>

                          <div className="-mt-2 -mr-0.5 shrink-0 md:hidden">
                            {isPersonal ? (
                              <SoloMascot animateOnView entranceDelay={0.28} className="w-[50px]" />
                            ) : (
                              <PairedMascots className="w-[66px]" />
                            )}
                          </div>
                        </div>

                        <h3 className="mt-3.5 font-display text-[22px] font-bold leading-[27px] tracking-[-0.02em] text-ink md:mt-3.5 md:text-[25px] md:leading-[30px] md:tracking-[-0.025em] xl:mt-4 xl:text-[32px] xl:leading-[36px]">
                          {card.titleLines[0]}{" "}
                          <br className="hidden md:inline" />
                          {card.titleLines[1]}
                        </h3>

                        <p className="mt-2 font-body text-[13px] leading-[19px] text-muted md:mt-2.5 md:text-[13.5px] md:leading-[20px] xl:mt-3.5 xl:text-[15px] xl:leading-[23px]">
                          {card.description}
                        </p>

                        <ul className="mt-3.5 space-y-1.5 md:mt-4 md:space-y-1.5 xl:mt-7 xl:space-y-2.5">
                          {card.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2 font-body text-[12.5px] font-bold leading-[18px] text-ink xl:text-[14px] xl:leading-[20px]"
                            >
                              <span aria-hidden="true" className="shrink-0">
                                ✓
                              </span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <motion.div
                        initial={
                          prefersReducedMotion
                            ? false
                            : { opacity: 0, y: 18, scale: 0.85 }
                        }
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={VIEWPORT_ONCE}
                        transition={bouncy(0.38 + index * 0.1)}
                        className="mt-5 hidden pl-6 xl:block"
                      >
                        {isPersonal ? (
                          <SoloMascot animateOnView entranceDelay={0.34} className="w-[89px]" />
                        ) : (
                          <PairedMascots className="w-[114px]" />
                        )}
                      </motion.div>
                    </div>

                    <div className="relative z-10 mt-6 flex items-end justify-center md:mt-8 md:justify-end xl:mt-0 xl:shrink-0 xl:items-center xl:pr-2">
                      <motion.div
                        initial={
                          prefersReducedMotion
                            ? false
                            : { opacity: 0, y: 16, scale: 0.84 }
                        }
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={VIEWPORT_ONCE}
                        transition={bouncy(0.38 + index * 0.1)}
                        className="absolute bottom-3 left-0 hidden md:block xl:hidden"
                      >
                        {isPersonal ? (
                          <SoloMascot animateOnView entranceDelay={0.34} className="w-[69px]" />
                        ) : (
                          <PairedMascots className="w-[86px]" />
                        )}
                      </motion.div>

                      <motion.div
                        initial={
                          prefersReducedMotion
                            ? false
                            : {
                                opacity: 0,
                                y: 30,
                                scale: 0.92,
                                rotate: isPersonal ? -1.8 : 1.8,
                              }
                        }
                        whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                        viewport={VIEWPORT_ONCE}
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { ...SPRING_PHONE, delay: 0.28 + index * 0.12 }
                        }
                      >
                        <motion.div
                          animate={
                            prefersReducedMotion
                              ? undefined
                              : {
                                  y: isActive ? -4 : 0,
                                  rotate: isActive ? 0 : isPersonal ? -1 : 1,
                                }
                          }
                          transition={SPRING_PHONE}
                        >
                          <PhoneMockup
                            src={screen.src}
                            alt={card.screenAlt}
                            width={screen.width}
                            height={screen.height}
                            className="h-[372px] w-[188px] md:h-[364px] md:w-[184px] xl:h-[448px] xl:w-[222px]"
                            frameClassName="rounded-[24px] p-[5.5px] md:rounded-[26px] md:p-[6px] xl:rounded-[40px] xl:p-2"
                            viewportClassName="rounded-[18.5px] md:rounded-[20px] xl:rounded-[32px]"
                            silhouetteClassName={`translate-x-[9px] translate-y-[11px] rounded-[24px] md:rounded-[26px] xl:translate-x-[10px] xl:translate-y-[12px] xl:rounded-[40px] ${card.phoneSilhouetteClass}`}
                          />
                        </motion.div>
                      </motion.div>
                    </div>
                  </motion.article>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={smooth(0.36, 0.72)}
            whileHover="hover"
            className="mt-4 flex items-center gap-3.5 rounded-[22px] bg-cream px-4 py-3.5 md:mt-5 md:gap-4 md:rounded-[28px] md:px-5 md:py-4 xl:mt-6 xl:rounded-pill xl:px-6 xl:py-3.5"
          >
            <motion.svg
              viewBox="0 0 34 34"
              fill="none"
              aria-hidden="true"
              variants={prefersReducedMotion ? undefined : LOCK_WIGGLE_VARIANTS}
              className="size-[30px] shrink-0 md:size-[34px]"
            >
              <path
                d="M10.39 15.11 V11.33 C10.39 7.68 13.35 4.72 17 4.72 C20.65 4.72 23.61 7.68 23.61 11.33 V15.11"
                stroke="var(--color-ink)"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <rect
                x="6.61"
                y="14.17"
                width="20.78"
                height="15.11"
                rx="4.72"
                fill="var(--color-yellow)"
                stroke="var(--color-ink)"
                strokeWidth="2.8"
              />
              <circle cx="17" cy="21.72" r="2.36" fill="var(--color-ink)" />
            </motion.svg>

            <div className="min-w-0">
              <p className="font-display text-[14.5px] font-bold leading-snug text-ink md:text-[15.5px] xl:text-[17px]">
                {TWO_MODES_PRIVACY_NOTE.title}
              </p>
              <p className="mt-0.5 font-body text-[12.5px] leading-[17.5px] text-muted md:text-[13px] md:leading-[18px] xl:text-[14.5px] xl:leading-[20px]">
                <span className="sm:hidden">{TWO_MODES_PRIVACY_NOTE.descriptionCompact}</span>
                <span className="hidden sm:inline">
                  {TWO_MODES_PRIVACY_NOTE.descriptionDesktop}
                </span>
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <div aria-hidden="true" className="mt-4 flex justify-center md:mt-3 lg:mt-2">
        <motion.svg
          viewBox="0 0 520 156"
          fill="none"
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="h-auto w-[190px] sm:w-[240px] md:w-[340px] lg:w-[520px]"
        >
          <defs>
            <mask id="modes-ribbon-reveal">
              <motion.path
                variants={{
                  hidden: { pathLength: 0 },
                  visible: {
                    pathLength: 1,
                    transition: prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.95, delay: 0.15, ease: EASE_CALM },
                  },
                }}
                d="M34.67 10.4 C104 104 398.67 52 485.33 145.6"
                stroke="white"
                strokeWidth="8"
                strokeLinecap="round"
              />
            </mask>
          </defs>
          <path
            d="M34.67 10.4 C104 104 398.67 52 485.33 145.6"
            stroke="var(--color-ink)"
            strokeOpacity="0.22"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeDasharray="7.8 7.8"
            mask="url(#modes-ribbon-reveal)"
          />
          <motion.circle
            variants={{
              hidden: { scale: 0, opacity: 0 },
              visible: { scale: 1, opacity: 1, transition: bouncy(0.55) },
            }}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            cx="260"
            cy="78"
            r="6.07"
            fill="var(--color-pink)"
            stroke="var(--color-ink)"
            strokeWidth="1.75"
          />
        </motion.svg>
      </div>
    </section>
  );
};

export default TwoModesSection;
