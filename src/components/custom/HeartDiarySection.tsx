import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import heartDiaryPersonalScreen from "../../assets/images/heart-diary-personal.webp";
import heartDiarySharedScreen from "../../assets/images/heart-diary-shared.webp";
import { HEART_DIARY_MOODS, type DiaryVisibilityKey } from "../../interfaces";
import { PhoneMockup } from "../shared";

const EASE_CALM: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Unhurried, playful springs aligned with HeroSection, TwoModesSection & TinyPlannerSection.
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

const VIEWPORT_ONCE = { once: true, amount: "some" } as const;

const HeartDiarySection = () => {
  const [activeDiary, setActiveDiary] = useState<DiaryVisibilityKey>("shared");

  const prefersReducedMotion = useReducedMotion();

  const isPersonalFocused = activeDiary === "personal";

  const smooth = (delay: number, duration = 0.72) =>
    prefersReducedMotion
      ? { duration: 0 }
      : { duration, delay, ease: EASE_CALM };

  const bouncy = (delay: number) =>
    prefersReducedMotion ? { duration: 0 } : { ...SPRING_BOUNCY, delay };

  return (
    <section
      id="heart-diary"
      aria-labelledby="heart-diary-heading"
      className="relative mx-auto mt-4 w-full max-w-[1296px] scroll-mt-24 pb-4 md:mt-6 lg:mt-4 lg:pb-2"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_480px] lg:items-center lg:gap-x-10 xl:grid-cols-[minmax(0,1fr)_624px] xl:gap-x-[76px]">
        <div className="contents md:order-1 md:flex md:flex-col lg:justify-center">
          <div className="order-1">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: -10, scale: 0.88 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={bouncy(0.06)}
              className="inline-flex h-[30px] items-center gap-2 rounded-pill bg-pink px-4 font-body text-[11px] font-bold uppercase leading-none tracking-[0.065em] text-ink md:h-8 md:text-[11.5px] xl:h-[34px] xl:px-5 xl:text-[12px]"
            >
              <span aria-hidden="true" className="text-[9px]">
                ●
              </span>
              <span>Heart Diary</span>
            </motion.div>

            <motion.h2
              id="heart-diary-heading"
              initial={prefersReducedMotion ? false : "hidden"}
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="mt-3 font-display text-[31px] font-bold leading-[36px] tracking-[-0.032em] text-ink md:mt-3.5 md:text-[40px] md:leading-[45px] md:tracking-[-0.03em] lg:text-[46px] lg:leading-[50px] xl:mt-4 xl:text-[52px] xl:leading-[56px] xl:tracking-[-0.032em]"
            >
              <span className="inline-block overflow-hidden pb-1.5 -mb-1.5">
                <motion.span
                  variants={{
                    hidden: { opacity: 0, y: "105%", rotate: 1.3 },
                    visible: { opacity: 1, y: "0%", rotate: 0, transition: smooth(0.12, 0.76) },
                  }}
                  className="inline-block origin-left"
                >
                  Dear little heart.
                </motion.span>
              </span>
            </motion.h2>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={smooth(0.24, 0.72)}
              className="mt-3 max-w-[540px] font-body text-[14.5px] leading-[22px] text-muted md:mt-3.5 md:text-[15.5px] md:leading-[24px] lg:text-[16px] lg:leading-[25px] xl:mt-4 xl:text-[17px] xl:leading-[27px]"
            >
              <span className="sm:hidden">
                Write down quiet feelings, stamp your daily mood, and frame small photo memories.
                Keep personal pages private, or share favorites into your couple album.
              </span>
              <span className="hidden sm:inline">
                Write down quiet feelings, stamp your daily mood, and frame small photo memories.
                Keep personal pages strictly to yourself, or share favorite moments into your couple
                album.
              </span>
            </motion.p>
          </div>

          <div className="order-3 mt-5 w-full space-y-3 md:mt-6 md:space-y-3.5 xl:mt-7 xl:max-w-[560px] xl:space-y-4">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={smooth(0.24, 0.72)}
              className="rounded-[22px] bg-cream-warm px-4 py-4 md:px-5 md:py-5 xl:rounded-[24px] xl:px-6 xl:py-5"
            >
              <p className="font-body text-[10.5px] font-bold uppercase leading-tight tracking-[0.06em] text-muted md:text-[11px] xl:tracking-[0.08em]">
                <span className="sm:hidden">Five daily mood stamps · private</span>
                <span className="hidden sm:inline">
                  Five daily mood stamps · private by default
                </span>
              </p>

              <ul
                aria-label="Five daily mood stamps"
                className="mt-3 flex flex-wrap gap-2 md:mt-3.5 md:gap-2.5"
              >
                {HEART_DIARY_MOODS.map((mood, index) => (
                  <motion.li
                    key={mood.id}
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
                        : { ...SPRING_PILL, delay: 0.28 + index * 0.055 }
                    }
                  >
                    <motion.span
                      whileHover={
                        prefersReducedMotion
                          ? undefined
                          : { y: -3, rotate: index % 2 === 0 ? -1.5 : 1.5 }
                      }
                      transition={SPRING_HOVER}
                      className={`inline-flex h-[34px] items-center justify-center rounded-pill px-4 font-body text-[12.5px] font-bold leading-none text-ink select-none md:h-9 md:px-[18px] md:text-[13.5px] xl:h-10 xl:px-5 xl:text-[14px] ${mood.surfaceClass}`}
                    >
                      {mood.label}
                    </motion.span>
                  </motion.li>
                ))}
              </ul>

              <p className="mt-3 font-body text-[13px] leading-[19px] text-muted md:mt-3.5 xl:text-[14px] xl:leading-[20px]">
                <span className="sm:hidden">
                  One quick check-in a day — browse stories by month.
                </span>
                <span className="hidden sm:inline">
                  One quick check-in a day — browse your stories anytime by month.
                </span>
              </p>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={smooth(0.34, 0.72)}
              className="rounded-[22px] bg-cream-warm px-4 py-4 md:px-5 md:py-5 xl:rounded-[24px] xl:px-6 xl:py-5"
            >
              <div
                role="group"
                aria-label="Preview Personal Diary or Shared Album"
                className="flex flex-wrap items-center gap-2 md:gap-3"
              >
                <motion.button
                  type="button"
                  aria-pressed={isPersonalFocused}
                  onClick={() => setActiveDiary("personal")}
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  transition={SPRING_HOVER}
                  className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-pill border-2 bg-lavender px-3.5 font-body text-[12px] font-bold leading-none text-ink transition-[border-color,box-shadow] duration-200 ease-enter md:px-4 md:text-[13px] xl:px-5 ${
                    isPersonalFocused
                      ? "border-ink shadow-sticker-sm"
                      : "border-transparent hover:border-ink/35"
                  }`}
                >
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className="size-3.5 shrink-0"
                  >
                    <path
                      d="M5 7V5.25C5 3.6 6.35 2.25 8 2.25C9.65 2.25 11 3.6 11 5.25V7"
                      stroke="var(--color-ink)"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                    <rect
                      x="3.25"
                      y="6.75"
                      width="9.5"
                      height="7"
                      rx="2"
                      fill="var(--color-yellow)"
                      stroke="var(--color-ink)"
                      strokeWidth="1.5"
                    />
                  </svg>
                  <span className="sm:hidden">Personal</span>
                  <span className="hidden sm:inline">Personal Diary</span>
                </motion.button>

                <span
                  aria-hidden="true"
                  className="font-body text-[15px] font-bold leading-none text-ink md:text-[18px]"
                >
                  ⇄
                </span>

                <motion.button
                  type="button"
                  aria-pressed={!isPersonalFocused}
                  onClick={() => setActiveDiary("shared")}
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  transition={SPRING_HOVER}
                  className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-pill border-2 bg-pink px-3.5 font-body text-[12px] font-bold leading-none text-ink transition-[border-color,box-shadow] duration-200 ease-enter md:px-4 md:text-[13px] xl:px-5 ${
                    !isPersonalFocused
                      ? "border-ink shadow-sticker-sm"
                      : "border-transparent hover:border-ink/35"
                  }`}
                >
                  <span aria-hidden="true">♡</span>
                  <span className="sm:hidden">Shared</span>
                  <span className="hidden sm:inline">Shared Album</span>
                </motion.button>
              </div>

              <p className="mt-3 font-body text-[13px] leading-[19px] text-muted xl:text-[14px] xl:leading-[20px]">
                <span className="sm:hidden">
                  You pick visibility per entry. Private pages never leak.
                </span>
                <span className="hidden sm:inline">
                  You pick visibility per entry. Private pages never leak to your partner.
                </span>
              </p>
            </motion.div>
          </div>
        </div>

        <div className="relative order-2 mt-8 md:mt-8 lg:mt-0">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 30, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={smooth(0.08, 0.82)}
            aria-hidden="true"
            className="relative h-[clamp(395px,106vw,440px)] w-full overflow-hidden rounded-tl-[140px] rounded-tr-[32px] rounded-br-[32px] rounded-bl-[32px] bg-pink md:h-[504px] md:rounded-tl-[180px] md:rounded-tr-[44px] md:rounded-br-[44px] md:rounded-bl-[44px] lg:h-[520px] lg:rounded-tl-[196px] lg:rounded-tr-[44px] lg:rounded-br-[44px] lg:rounded-bl-[44px] xl:h-[580px] xl:rounded-tl-[220px] xl:rounded-tr-[48px] xl:rounded-br-[48px] xl:rounded-bl-[48px]"
          >
            <motion.div
              initial={
                prefersReducedMotion ? false : { scale: 0.55, x: 24, y: -24, opacity: 0 }
              }
              whileInView={{ scale: 1, x: 0, y: 0, opacity: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={bouncy(0.24)}
              className="pointer-events-none absolute -top-[58px] -right-[54px] size-[210px] rounded-full bg-yellow/90 md:-top-[70px] md:-right-[50px] md:size-[280px] lg:-top-[80px] lg:-right-[76px] xl:size-[340px]"
            />
            <motion.div
              initial={
                prefersReducedMotion ? false : { scale: 0.55, x: -24, y: 24, opacity: 0 }
              }
              whileInView={{ scale: 1, x: 0, y: 0, opacity: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={bouncy(0.32)}
              className="pointer-events-none absolute -bottom-[84px] -left-[52px] size-[210px] rounded-full bg-lavender/70 md:-bottom-[104px] md:-left-[56px] md:size-[260px] lg:-bottom-[120px] lg:-left-[60px] lg:size-[250px] lg:bg-lavender/65 xl:size-[300px]"
            />
          </motion.div>

          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 36, scale: 0.9, rotate: 5 }
            }
            whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { ...SPRING_PHONE, delay: 0.34 }
            }
            onClick={() => setActiveDiary("personal")}
            className={`absolute top-[42px] right-[6%] w-[44%] max-w-[172px] cursor-pointer md:top-[38px] md:right-auto md:left-[52%] md:w-auto md:max-w-none lg:top-[52px] lg:left-[236px] xl:top-[63px] xl:left-[286px] ${
              isPersonalFocused ? "z-30" : "z-10"
            }`}
          >
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: isPersonalFocused ? -10 : 0,
                      scale: isPersonalFocused ? 1.035 : 1,
                    }
              }
              transition={SPRING_PHONE}
              className="-rotate-[4deg] md:rotate-[2.5deg] lg:-rotate-[4.5deg] xl:-rotate-[5deg]"
            >
              <PhoneMockup
                src={heartDiaryPersonalScreen}
                alt="Alongio Personal Heart Diary screen showing private journal entries and daily mood stamps"
                width={780}
                height={1688}
                className="aspect-[172/372] w-full md:aspect-auto md:h-[452px] md:w-[210px] lg:h-[428px] lg:w-[198px] xl:h-[518px] xl:w-[240px]"
                frameClassName="rounded-[24px] p-[5px] md:rounded-[32px] md:p-[6.5px] xl:rounded-[40px] xl:p-2"
                viewportClassName="rounded-[19px] md:rounded-[25.5px] xl:rounded-[32px]"
                silhouetteClassName="translate-x-[7px] translate-y-[9px] rounded-[24px] md:translate-x-[9px] md:translate-y-[11px] md:rounded-[32px] xl:translate-x-[10px] xl:translate-y-[12px] xl:rounded-[40px]"
              />
            </motion.div>
          </motion.div>

          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 36, scale: 0.92, rotate: -3.5 }
            }
            whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { ...SPRING_PHONE, delay: 0.2 }
            }
            onClick={() => setActiveDiary("shared")}
            className={`absolute -top-3.5 left-[8%] w-[49%] max-w-[192px] cursor-pointer md:-top-5 md:left-[17%] md:w-auto md:max-w-none lg:-top-8 lg:left-[34px] xl:-top-[45px] xl:left-[68px] ${
              isPersonalFocused ? "z-20" : "z-30"
            }`}
          >
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: isPersonalFocused ? 4 : -4,
                      scale: isPersonalFocused ? 0.98 : 1,
                    }
              }
              transition={SPRING_PHONE}
              className="rotate-[2deg] md:-rotate-2 lg:rotate-2"
            >
              <PhoneMockup
                src={heartDiarySharedScreen}
                alt="Alongio Shared Heart Diary album displaying shared couple memories and framed photos"
                width={780}
                height={1688}
                className="aspect-[192/414] w-full md:aspect-auto md:h-[514px] md:w-[238px] lg:h-[494px] lg:w-[228px] xl:h-[602px] xl:w-[278px]"
                frameClassName="rounded-[26px] p-[5.5px] md:rounded-[34px] md:p-[7px] xl:rounded-[40px] xl:p-2"
                viewportClassName="rounded-[20.5px] md:rounded-[27px] xl:rounded-[32px]"
                silhouetteClassName="translate-x-[7px] translate-y-[9px] rounded-[26px] md:translate-x-[9px] md:translate-y-[11px] md:rounded-[34px] xl:translate-x-[10px] xl:translate-y-[12px] xl:rounded-[40px]"
              />
            </motion.div>
          </motion.div>

          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, scale: 0.58, y: 14, rotate: -16 }
            }
            whileInView={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={bouncy(0.46)}
            className="absolute -top-2 left-2 z-40 md:top-0 md:left-5 lg:-top-4 lg:-left-4 xl:-top-[22px] xl:-left-[22px]"
          >
            <motion.svg
              viewBox="0 0 84 84"
              fill="none"
              aria-hidden="true"
              whileHover={prefersReducedMotion ? undefined : { y: -4, rotate: 7, scale: 1.07 }}
              transition={SPRING_HOVER}
              className="size-[58px] overflow-visible select-none md:size-[70px] lg:size-[74px] xl:size-[84px]"
            >
              <g transform="translate(42 42) rotate(-10) translate(-42 -42)">
                <path
                  d="M44.5 64 L44.5 76 L50.5 71 L56.5 76 L56.5 64 Z"
                  fill="var(--color-yellow)"
                  stroke="var(--color-ink)"
                  strokeWidth="2.6"
                  strokeLinejoin="round"
                />
                <rect
                  x="19"
                  y="12"
                  width="46"
                  height="56.5"
                  rx="9.4"
                  fill="var(--color-cream)"
                  stroke="var(--color-ink)"
                  strokeWidth="3.15"
                />
                <line
                  x1="29.5"
                  y1="12"
                  x2="29.5"
                  y2="68.5"
                  stroke="var(--color-ink)"
                  strokeWidth="3.15"
                />
                <path
                  d="M47 47.5 C47 47.5 36.5 41.2 36.5 34.4 C36.5 31 39.2 28.5 42.3 28.5 C44.4 28.5 46.1 29.6 47 31.3 C47.9 29.6 49.6 28.5 51.7 28.5 C54.8 28.5 57.5 31 57.5 34.4 C57.5 41.2 47 47.5 47 47.5 Z"
                  fill="var(--color-pink)"
                />
              </g>
            </motion.svg>
          </motion.div>
        </div>
      </div>

      <div aria-hidden="true" className="mt-5 flex justify-center md:mt-6 lg:mt-8">
        <motion.svg
          viewBox="0 0 520 156"
          fill="none"
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="h-auto w-[190px] sm:w-[240px] md:w-[340px] lg:w-[520px]"
        >
          <defs>
            <mask id="diary-ribbon-reveal">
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
            mask="url(#diary-ribbon-reveal)"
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

export default HeartDiarySection;
