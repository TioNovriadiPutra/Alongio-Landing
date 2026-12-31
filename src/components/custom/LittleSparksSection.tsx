import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import littleSparksCoupleScreen from "../../assets/images/little-sparks-couple.webp";
import littleSparksRevealScreen from "../../assets/images/little-sparks-reveal.webp";
import { LITTLE_SPARKS_DECKS } from "../../interfaces";
import { PhoneMockup } from "../shared";

const EASE_CALM: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Unhurried, playful springs aligned with HeroSection, TwoModesSection, TinyPlannerSection & HeartDiarySection.
const SPRING_BOUNCY = {
  type: "spring" as const,
  stiffness: 205,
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
  stiffness: 160,
  damping: 18,
  mass: 1.04,
};

const SPRING_HOVER = {
  type: "spring" as const,
  stiffness: 290,
  damping: 18,
};

const HEADING_LINES = ["Little sparks,", "deeper bonds."] as const;

const VIEWPORT_ONCE = { once: true, amount: "some" } as const;

const LittleSparksSection = () => {
  const [highlightReveal, setHighlightReveal] = useState(false);

  const prefersReducedMotion = useReducedMotion();

  const smooth = (delay: number, duration = 0.72) =>
    prefersReducedMotion
      ? { duration: 0 }
      : { duration, delay, ease: EASE_CALM };

  const bouncy = (delay: number) =>
    prefersReducedMotion ? { duration: 0 } : { ...SPRING_BOUNCY, delay };

  return (
    <section
      id="little-sparks"
      aria-labelledby="little-sparks-heading"
      className="relative mx-auto mt-4 w-full max-w-[1296px] scroll-mt-24 pb-4 md:mt-10 lg:mt-8 lg:pb-2"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[490px_minmax(0,1fr)] lg:items-center lg:gap-x-10 xl:grid-cols-[632px_minmax(0,1fr)] xl:gap-x-[56px]">
        <div className="contents md:order-2 md:mt-8 md:flex md:flex-col lg:mt-0 lg:justify-center">
          <div className="order-1">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: -10, scale: 0.88 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={bouncy(0.06)}
              className="inline-flex h-[30px] items-center gap-2 rounded-pill bg-green px-4 font-body text-[11px] font-bold uppercase leading-none tracking-[0.065em] text-ink md:h-8 md:text-[11.5px] xl:h-[34px] xl:px-5 xl:text-[12px]"
            >
              <span aria-hidden="true" className="text-[9px]">
                ●
              </span>
              <span>Little Sparks</span>
            </motion.div>

            <motion.h2
              id="little-sparks-heading"
              initial={prefersReducedMotion ? false : "hidden"}
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="mt-3 font-display text-[31px] font-bold leading-[36px] tracking-[-0.032em] text-ink md:mt-3.5 md:text-[40px] md:leading-[45px] md:tracking-[-0.03em] lg:text-[46px] lg:leading-[50px] xl:mt-4 xl:text-[52px] xl:leading-[56px] xl:tracking-[-0.032em]"
            >
              {HEADING_LINES.map((line, index) => (
                <span
                  key={line}
                  className="block overflow-hidden pb-1.5 -mb-1.5 md:inline-block lg:block"
                >
                  <motion.span
                    variants={{
                      hidden: { opacity: 0, y: "105%", rotate: 1.3 },
                      visible: {
                        opacity: 1,
                        y: "0%",
                        rotate: 0,
                        transition: smooth(0.12 + index * 0.1, 0.76),
                      },
                    }}
                    className="inline-block origin-left"
                  >
                    {line}
                    {index === 0 ? "\u00A0" : ""}
                  </motion.span>
                </span>
              ))}
            </motion.h2>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={smooth(0.28, 0.72)}
              className="mt-3 max-w-[540px] font-body text-[14.5px] leading-[22px] text-muted md:mt-3.5 md:text-[15.5px] md:leading-[24px] lg:text-[16px] lg:leading-[25px] xl:mt-4 xl:text-[17px] xl:leading-[27px]"
            >
              One quick daily prompt, a shared wish jar, and cozy card decks for late-night calls —
              built to turn small talks into plans.
            </motion.p>
          </div>

          <div className="order-3 mt-5 grid w-full grid-cols-1 gap-3 md:mt-6 md:grid-cols-2 md:gap-4 lg:grid-cols-1 lg:gap-3.5 xl:mt-7 xl:max-w-[560px] xl:gap-4">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={smooth(0.24, 0.72)}
              className="rounded-[22px] bg-cream-warm px-4 py-4 md:px-5 md:py-5 xl:rounded-[24px] xl:px-6 xl:py-5"
            >
              <span className="inline-flex h-[26px] items-center gap-1.5 rounded-pill bg-yellow px-3.5 font-body text-[10.5px] font-bold uppercase leading-none tracking-[0.065em] text-ink md:h-7 xl:h-[30px] xl:px-4 xl:text-[11px]">
                <span aria-hidden="true">✦</span>
                <span>Locked Reveal</span>
              </span>

              <h3 className="mt-2.5 font-display text-[17.5px] font-bold leading-[22px] text-ink md:text-[18.5px] md:leading-[23px] xl:mt-3 xl:text-[20px] xl:leading-[25px]">
                Answer yours to unlock theirs.
              </h3>

              <p className="mt-1.5 font-body text-[13px] leading-[19px] text-muted xl:text-[14px] xl:leading-[20px]">
                In Couple Mode, both answers stay sealed until you both reply — then flip open
                together with warm reactions.
              </p>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={smooth(0.34, 0.72)}
              className="rounded-[22px] bg-cream-warm px-4 py-4 md:px-5 md:py-5 xl:rounded-[24px] xl:px-6 xl:py-5"
            >
              <p className="font-body text-[10.5px] font-bold uppercase leading-tight tracking-[0.065em] text-muted xl:text-[11px] xl:tracking-[0.08em]">
                Spark list &amp; card decks
              </p>

              <h3 className="mt-1.5 font-display text-[17.5px] font-bold leading-[22px] text-ink md:mt-2 md:text-[18.5px] md:leading-[23px] xl:text-[20px] xl:leading-[25px]">
                <span className="sm:hidden">Pick Together &amp; 7 themed decks.</span>
                <span className="hidden sm:inline">Pick Together voting &amp; 7 themed decks.</span>
              </h3>

              <ul
                aria-label="Sample Little Sparks themed card decks"
                className="mt-3 flex flex-wrap gap-2 xl:mt-3.5 xl:gap-2.5"
              >
                {LITTLE_SPARKS_DECKS.map((deck, index) => (
                  <motion.li
                    key={deck.id}
                    initial={
                      prefersReducedMotion
                        ? false
                        : {
                            opacity: 0,
                            y: 14,
                            scale: 0.82,
                            rotate: index % 2 === 0 ? -3.5 : 3.5,
                          }
                    }
                    whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                    viewport={VIEWPORT_ONCE}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { ...SPRING_PILL, delay: 0.3 + index * 0.055 }
                    }
                  >
                    <motion.span
                      whileHover={
                        prefersReducedMotion
                          ? undefined
                          : { y: -3, rotate: index % 2 === 0 ? -1.5 : 1.5 }
                      }
                      transition={SPRING_HOVER}
                      className={`inline-flex h-8 items-center justify-center rounded-pill px-4 font-body text-[12px] font-bold leading-none text-ink select-none md:h-[34px] md:text-[12.5px] xl:h-9 xl:px-5 xl:text-[13px] ${deck.surfaceClass}`}
                    >
                      {deck.label}
                    </motion.span>
                  </motion.li>
                ))}
              </ul>

              <p className="mt-3 font-body text-[13px] leading-[19px] text-muted xl:mt-3.5 xl:text-[14px] xl:leading-[20px]">
                <span className="sm:hidden">
                  Swipe cards live during calls or vote on 3 ideas.
                </span>
                <span className="hidden sm:inline">
                  Swipe cards live during evening calls, or vote on 3 date ideas without decision
                  fatigue.
                </span>
              </p>
            </motion.div>
          </div>
        </div>

        <div className="relative order-2 mt-12 md:order-1 md:mt-10 lg:mt-4">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 30, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={smooth(0.08, 0.82)}
            aria-hidden="true"
            className="relative h-[clamp(370px,104vw,426px)] w-full overflow-hidden rounded-tl-[32px] rounded-tr-[32px] rounded-br-[140px] rounded-bl-[32px] bg-green md:h-[526px] md:rounded-tl-[44px] md:rounded-tr-[44px] md:rounded-br-[180px] md:rounded-bl-[44px] lg:h-[540px] lg:rounded-tl-[44px] lg:rounded-tr-[44px] lg:rounded-br-[196px] lg:rounded-bl-[44px] xl:h-[610px] xl:rounded-tl-[48px] xl:rounded-tr-[48px] xl:rounded-br-[220px] xl:rounded-bl-[48px]"
          >
            <motion.div
              initial={
                prefersReducedMotion ? false : { scale: 0.55, x: -24, y: -24, opacity: 0 }
              }
              whileInView={{ scale: 1, x: 0, y: 0, opacity: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={bouncy(0.24)}
              className="pointer-events-none absolute -top-[62px] -left-[52px] size-[200px] rounded-full bg-yellow/82 md:-top-[76px] md:-left-[56px] md:size-[260px] lg:-top-[90px] lg:-left-[60px] xl:size-[320px]"
            />
            <motion.div
              initial={
                prefersReducedMotion ? false : { scale: 0.55, x: 24, y: 24, opacity: 0 }
              }
              whileInView={{ scale: 1, x: 0, y: 0, opacity: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={bouncy(0.32)}
              className="pointer-events-none absolute -right-[38px] -bottom-[60px] size-[200px] rounded-full bg-indigo/72 md:-right-[32px] md:-bottom-[68px] md:size-[250px] lg:-right-[28px] lg:-bottom-[70px] xl:size-[300px]"
            />
          </motion.div>

          <motion.svg
            viewBox="0 0 150 58"
            fill="none"
            aria-hidden="true"
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="pointer-events-none absolute -top-[36px] left-1/2 z-20 w-[108px] -translate-x-1/2 md:-top-[48px] md:w-[138px] lg:-top-[50px] lg:left-[190px] lg:w-[132px] lg:translate-x-0 xl:-top-[55px] xl:left-[239px] xl:w-[150px]"
          >
            <defs>
              <mask id="unlock-arrow-reveal">
                <motion.path
                  variants={{
                    hidden: { pathLength: 0 },
                    visible: { pathLength: 1, transition: smooth(0.32, 0.8) },
                  }}
                  d="M10 45 C53 17 95 14 135 35"
                  stroke="white"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
              </mask>
            </defs>
            <path
              d="M10 45 C53 17 95 14 135 35"
              stroke="var(--color-ink)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="5 5"
              mask="url(#unlock-arrow-reveal)"
            />
            <motion.path
              variants={{
                hidden: { opacity: 0, scale: 0.5 },
                visible: { opacity: 1, scale: 1, transition: bouncy(0.76) },
              }}
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
              d="M125 26.7 L138.3 35.8 L123.3 41.7"
              stroke="var(--color-ink)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>

          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: -14, scale: 0.86 }
            }
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={bouncy(0.32)}
            className="absolute -top-9 left-1/2 z-30 -translate-x-1/2 md:-top-14 lg:-top-14 xl:-top-[64px] xl:left-[206px] xl:translate-x-0"
          >
            <motion.button
              type="button"
              aria-pressed={highlightReveal}
              onClick={() => setHighlightReveal((prev) => !prev)}
              whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.03 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
              transition={SPRING_HOVER}
              className={`inline-flex h-[44px] cursor-pointer items-center gap-2 rounded-pill border-2 bg-yellow px-4 font-body text-[12px] font-bold leading-none whitespace-nowrap text-ink transition-[border-color,box-shadow] duration-200 ease-enter md:px-5 md:text-[13px] xl:px-6 xl:text-[14px] ${
                highlightReveal
                  ? "border-ink shadow-sticker-sm"
                  : "border-transparent hover:border-ink/40"
              }`}
            >
              <span aria-hidden="true">✦</span>
              <span>Both reply → Unlock!</span>
            </motion.button>
          </motion.div>

          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, scale: 0.58, y: 14, rotate: 16 }
            }
            whileInView={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={bouncy(0.46)}
            className="absolute -top-[34px] right-2 z-30 md:-top-11 md:right-[18px] lg:-top-9 lg:right-3 xl:-top-[43px] xl:right-[17px]"
          >
            <motion.svg
              viewBox="0 0 82 82"
              fill="none"
              aria-hidden="true"
              whileHover={prefersReducedMotion ? undefined : { y: -4, rotate: -7, scale: 1.07 }}
              transition={SPRING_HOVER}
              className="size-[56px] overflow-visible select-none md:size-[68px] lg:size-[72px] xl:size-[82px]"
            >
              <rect
                x="11"
                y="19"
                width="39"
                height="49"
                rx="9.2"
                transform="rotate(-14 30.5 43.5)"
                fill="var(--color-indigo)"
                stroke="var(--color-ink)"
                strokeWidth="3.08"
              />
              <g transform="rotate(8 49 38)">
                <rect
                  x="29"
                  y="12"
                  width="41"
                  height="51"
                  rx="9.2"
                  fill="var(--color-cream)"
                  stroke="var(--color-ink)"
                  strokeWidth="3.07"
                />
                <path
                  d="M49.5 22 L52.2 31.3 L61.5 34 L52.2 36.7 L49.5 46 L46.8 36.7 L37.5 34 L46.8 31.3 Z"
                  fill="var(--color-pink)"
                />
                <line
                  x1="40.3"
                  y1="54.2"
                  x2="58.7"
                  y2="54.2"
                  stroke="var(--color-ink)"
                  strokeWidth="3.07"
                  strokeLinecap="round"
                />
              </g>
            </motion.svg>
          </motion.div>

          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 34, scale: 0.92, rotate: -3 }
            }
            whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { ...SPRING_PHONE, delay: 0.18 }
            }
            onClick={() => setHighlightReveal(false)}
            className="absolute top-[26px] left-[4%] z-10 w-[43%] max-w-[154px] cursor-pointer md:top-5 md:left-[12%] md:w-auto md:max-w-none lg:-top-3.5 lg:left-5 xl:-top-[19px] xl:left-[44px]"
          >
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: highlightReveal ? 4 : 0,
                      scale: highlightReveal ? 0.97 : 1,
                    }
              }
              transition={SPRING_PHONE}
              className="-rotate-[1.5deg] md:-rotate-2 lg:rotate-2 xl:rotate-[2.5deg]"
            >
              <PhoneMockup
                src={littleSparksCoupleScreen}
                alt="Alongio Daily Spark sealed state waiting for both partners to reply before unlocking"
                width={780}
                height={1736}
                className="aspect-[154/336] w-full md:aspect-auto md:h-[496px] md:w-[224px] lg:h-[462px] lg:w-[208px] xl:h-[568px] xl:w-[256px]"
                frameClassName="rounded-[24px] p-[5px] md:rounded-[30px] md:p-[6.5px] xl:rounded-[40px] xl:p-2"
                viewportClassName="rounded-[19px] md:rounded-[23.5px] xl:rounded-[32px]"
                silhouetteClassName="translate-x-[7px] translate-y-[9px] rounded-[24px] md:translate-x-[9px] md:translate-y-[11px] md:rounded-[30px] xl:translate-x-[10px] xl:translate-y-[12px] xl:rounded-[40px]"
              />
            </motion.div>
          </motion.div>

          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 38, scale: 0.92, rotate: 3.5 }
            }
            whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { ...SPRING_PHONE, delay: 0.32 }
            }
            onClick={() => setHighlightReveal(true)}
            className={`absolute top-[46px] right-[4%] w-[43%] max-w-[154px] cursor-pointer md:top-10 md:right-[10%] md:w-auto md:max-w-none lg:top-11 lg:right-6 xl:top-[54px] xl:right-auto xl:left-[312px] ${
              highlightReveal ? "z-30" : "z-20"
            }`}
          >
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: highlightReveal ? -10 : 0,
                      scale: highlightReveal ? 1.04 : 1,
                    }
              }
              transition={SPRING_PHONE}
              className="rotate-[1.5deg] md:rotate-2 lg:-rotate-2 xl:-rotate-[2.5deg]"
            >
              <PhoneMockup
                src={littleSparksRevealScreen}
                alt="Alongio Daily Spark unlocked reveal showing both partners' answers together with warm reactions"
                width={780}
                height={1736}
                className="aspect-[154/336] w-full md:aspect-auto md:h-[496px] md:w-[224px] lg:h-[462px] lg:w-[208px] xl:h-[568px] xl:w-[256px]"
                frameClassName="rounded-[24px] p-[5px] md:rounded-[30px] md:p-[6.5px] xl:rounded-[40px] xl:p-2"
                viewportClassName="rounded-[19px] md:rounded-[23.5px] xl:rounded-[32px]"
                silhouetteClassName="translate-x-[7px] translate-y-[9px] rounded-[24px] md:translate-x-[9px] md:translate-y-[11px] md:rounded-[30px] xl:translate-x-[10px] xl:translate-y-[12px] xl:rounded-[40px]"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div aria-hidden="true" className="mt-5 flex justify-center md:mt-6 lg:mt-10">
        <motion.svg
          viewBox="0 0 520 156"
          fill="none"
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="h-auto w-[190px] sm:w-[240px] md:w-[340px] lg:w-[520px]"
        >
          <defs>
            <mask id="sparks-ribbon-reveal">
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
            mask="url(#sparks-ribbon-reveal)"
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
            fill="var(--color-yellow)"
            stroke="var(--color-ink)"
            strokeWidth="1.75"
          />
        </motion.svg>
      </div>
    </section>
  );
};

export default LittleSparksSection;
