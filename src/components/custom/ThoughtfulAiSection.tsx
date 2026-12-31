import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  SPARK_MAGIC_PRESETS,
  THOUGHTFUL_AI_PILLARS,
  type SparkMagicPreset,
} from "../../interfaces";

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
  stiffness: 290,
  damping: 18,
};

const HEADING_LINES = ["Thoughtful AI that", "listens first."] as const;

const VIEWPORT_ONCE = { once: true, amount: "some" } as const;

const ThoughtfulAiSection = () => {
  const [activePresetId, setActivePresetId] = useState<SparkMagicPreset["id"]>("time");
  const [keptInDiary, setKeptInDiary] = useState(false);
  const [plannedSunday, setPlannedSunday] = useState(false);

  const prefersReducedMotion = useReducedMotion();

  const activePreset =
    SPARK_MAGIC_PRESETS.find((preset) => preset.id === activePresetId) ??
    SPARK_MAGIC_PRESETS[0];

  const smooth = (delay: number, duration = 0.72) =>
    prefersReducedMotion
      ? { duration: 0 }
      : { duration, delay, ease: EASE_CALM };

  const bouncy = (delay: number) =>
    prefersReducedMotion ? { duration: 0 } : { ...SPRING_BOUNCY, delay };

  return (
    <section
      id="gentle-ai"
      aria-labelledby="gentle-ai-heading"
      className="relative mx-auto mt-4 w-full max-w-[1296px] scroll-mt-24 pb-4 md:mt-8 lg:mt-6 lg:pb-2"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_520px] lg:items-center lg:gap-x-10 xl:grid-cols-[minmax(0,1fr)_676px] xl:gap-x-[56px]">
        <div className="contents md:order-1 md:flex md:flex-col lg:justify-center">
          <div className="order-1">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: -10, scale: 0.88 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={bouncy(0.06)}
              className="inline-flex min-h-[30px] items-center gap-2 rounded-pill bg-indigo px-4 py-1.5 font-body text-[10.5px] font-bold uppercase leading-none tracking-[0.065em] text-ink md:min-h-[34px] md:text-[11.5px] xl:min-h-[36px] xl:px-5"
            >
              <span aria-hidden="true">✦</span>
              <span className="sm:hidden">Thoughtful AI · Context-Aware</span>
              <span className="hidden sm:inline">
                Thoughtful AI · Context-Aware Companion
              </span>
            </motion.div>

            <motion.h2
              id="gentle-ai-heading"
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
              <span className="sm:hidden">
                Alongio quietly notices your week’s pace and moods, then offers calm reflections
                and realistic ideas — never lectures.
              </span>
              <span className="hidden sm:inline">
                Alongio quietly notices your week’s pace and moods, then offers calm reflections
                and realistic ideas to help you understand yourself — and each other — a little
                better.
              </span>
            </motion.p>
          </div>

          <div className="order-3 mt-5 w-full md:mt-6 xl:mt-7 xl:max-w-[560px]">
            <ul className="space-y-3 md:space-y-3.5 xl:space-y-4">
              {THOUGHTFUL_AI_PILLARS.map((pillar, index) => (
                <motion.li
                  key={pillar.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={smooth(0.24 + index * 0.1, 0.7)}
                >
                  <motion.div
                    whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                    transition={SPRING_HOVER}
                    className="flex items-start gap-3.5 rounded-[22px] bg-cream-warm px-4 py-4 md:items-center md:px-[18px] md:py-4 xl:gap-4 xl:rounded-[24px] xl:px-5 xl:py-[18px]"
                  >
                    <span
                      aria-hidden="true"
                      className={`flex size-10 shrink-0 items-center justify-center rounded-[14px] font-body text-[17px] font-bold leading-none text-ink xl:size-[44px] xl:text-[18px] ${pillar.badgeSurfaceClass}`}
                    >
                      {pillar.id === "reflection" && "✦"}
                      {pillar.id === "mood-care" && "♡"}
                      {pillar.id === "privacy" && (
                        <svg viewBox="0 0 18 18" fill="none" className="size-[18px]">
                          <path
                            d="M5.75 8V6C5.75 4.2 7.2 2.75 9 2.75C10.8 2.75 12.25 4.2 12.25 6V8"
                            stroke="var(--color-ink)"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                          />
                          <rect
                            x="3.75"
                            y="7.75"
                            width="10.5"
                            height="7.5"
                            rx="2.2"
                            fill="var(--color-cream)"
                            stroke="var(--color-ink)"
                            strokeWidth="1.7"
                          />
                        </svg>
                      )}
                    </span>

                    <div className="min-w-0">
                      <h3 className="font-display text-[15.5px] font-bold leading-[21px] text-ink lg:text-[17px] lg:leading-[22px] xl:text-[18px] xl:leading-[23px]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 font-body text-[13px] leading-[19px] text-muted xl:text-[14px] xl:leading-[20px]">
                        {pillar.description}
                      </p>
                    </div>
                  </motion.div>
                </motion.li>
              ))}
            </ul>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={smooth(0.56, 0.65)}
              className="mt-4 font-body text-[13px] font-medium leading-[19px] text-muted xl:mt-5 xl:text-[13.5px]"
            >
              Made for everyday self-awareness and gentle growth — never clinical advice or noisy
              chat.
            </motion.p>
          </div>
        </div>

        <div className="relative order-2 mt-7 md:mt-8 lg:mt-0">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={smooth(0.08, 0.8)}
            className="relative overflow-hidden rounded-tl-[32px] rounded-tr-[96px] rounded-br-[32px] rounded-bl-[32px] bg-lavender p-4 md:rounded-tl-[40px] md:rounded-tr-[160px] md:rounded-br-[40px] md:rounded-bl-[40px] md:p-7 xl:rounded-tl-[48px] xl:rounded-tr-[220px] xl:rounded-br-[48px] xl:rounded-bl-[48px] xl:p-9"
          >
            <motion.div
              aria-hidden="true"
              initial={
                prefersReducedMotion ? false : { scale: 0.55, x: 24, y: -24, opacity: 0 }
              }
              whileInView={{ scale: 1, x: 0, y: 0, opacity: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={bouncy(0.22)}
              className="pointer-events-none absolute -top-[50px] -right-[52px] size-[200px] rounded-full bg-indigo/72 md:-top-[80px] md:-right-[40px] md:size-[320px] xl:-right-[54px] xl:size-[340px]"
            />
            <motion.div
              aria-hidden="true"
              initial={
                prefersReducedMotion ? false : { scale: 0.55, x: -24, y: 24, opacity: 0 }
              }
              whileInView={{ scale: 1, x: 0, y: 0, opacity: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={bouncy(0.3)}
              className="pointer-events-none absolute -bottom-[20px] -left-[60px] size-[200px] rounded-full bg-yellow/60 md:-bottom-[40px] md:-left-[80px] md:size-[290px] xl:-bottom-[28px] xl:-left-[90px] xl:size-[310px]"
            />
            <motion.div
              aria-hidden="true"
              initial={
                prefersReducedMotion ? false : { scale: 0.55, x: 24, y: 24, opacity: 0 }
              }
              whileInView={{ scale: 1, x: 0, y: 0, opacity: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={bouncy(0.36)}
              className="pointer-events-none absolute -right-[36px] -bottom-[36px] size-[170px] rounded-full bg-pink/48 md:-right-[24px] md:-bottom-[28px] md:size-[240px] md:bg-pink/45 xl:-right-[44px] xl:-bottom-[18px] xl:size-[260px]"
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-3">
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: -10, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={VIEWPORT_ONCE}
                  transition={bouncy(0.18)}
                  className="inline-flex min-h-[34px] items-center rounded-pill bg-cream px-3.5 py-1.5 font-body text-[11.5px] font-bold leading-snug text-ink md:min-h-[42px] md:px-5 md:text-[13px] xl:min-h-[44px] xl:px-6"
                >
                  <span className="sm:hidden">Quiet context · Busy week + Tender</span>
                  <span className="hidden sm:inline">
                    Quiet context · Busy week + Tender mood (private)
                  </span>
                </motion.div>

                <motion.div
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, scale: 0.55, rotate: -20 }
                  }
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={bouncy(0.34)}
                  className="-mr-1 shrink-0 md:-mt-2 md:-mr-1 xl:hidden"
                >
                  <motion.svg
                    viewBox="0 0 84 84"
                    fill="none"
                    aria-hidden="true"
                    whileHover={prefersReducedMotion ? undefined : { rotate: 12, scale: 1.07 }}
                    transition={SPRING_HOVER}
                    className="size-[48px] overflow-visible select-none md:size-[68px]"
                  >
                    <circle
                      cx="42"
                      cy="42"
                      r="32.85"
                      fill="var(--color-yellow)"
                      stroke="var(--color-ink)"
                      strokeWidth="2.74"
                    />
                    <path
                      d="M42 20.1 L46.56 35.6 L62.09 40.17 L46.56 44.74 L42 60.26 L37.43 44.74 L21.91 40.17 L37.43 35.6 Z"
                      fill="var(--color-cream)"
                      stroke="var(--color-ink)"
                      strokeWidth="2.37"
                      strokeLinejoin="round"
                    />
                    <circle
                      cx="65.75"
                      cy="20.1"
                      r="6.4"
                      fill="var(--color-pink)"
                      stroke="var(--color-ink)"
                      strokeWidth="2"
                    />
                    <circle
                      cx="18.24"
                      cy="63.9"
                      r="5"
                      fill="var(--color-green)"
                      stroke="var(--color-ink)"
                      strokeWidth="2"
                    />
                  </motion.svg>
                </motion.div>
              </div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={smooth(0.24, 0.7)}
                className="mt-3.5 rounded-[22px] bg-cream p-4 md:mt-5 md:rounded-[26px] md:p-5 xl:rounded-[28px] xl:p-6"
              >
                <p className="font-body text-[10.5px] font-bold uppercase leading-tight tracking-[0.08em] text-muted xl:text-[11px]">
                  Daily spark · unlocked together
                </p>
                <p className="mt-1.5 font-display text-[15.5px] font-bold leading-snug text-ink md:text-[17.5px] xl:text-[18px]">
                  “What’s one tiny ritual you never want us to outgrow?”
                </p>

                <div className="mt-3 space-y-2.5 md:mt-3.5">
                  <div className="flex items-center gap-2.5 rounded-[14px] bg-cream-warm px-3.5 py-3 md:gap-3 md:rounded-[16px] md:px-4">
                    <span
                      aria-hidden="true"
                      className="size-3.5 shrink-0 rounded-full bg-pink md:size-4"
                    />
                    <p className="font-body text-[12.5px] font-medium leading-[18px] text-ink md:text-[13.5px] xl:text-[14px]">
                      <strong className="font-bold">Mia:</strong> Making iced matcha together on
                      slow Sunday mornings.
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5 rounded-[14px] bg-lavender px-3.5 py-3 md:gap-3 md:rounded-[16px] md:px-4">
                    <span
                      aria-hidden="true"
                      className="size-3.5 shrink-0 rounded-[5px] bg-yellow md:size-4"
                    />
                    <p className="font-body text-[12.5px] font-medium leading-[18px] text-ink md:text-[13.5px] xl:text-[14px]">
                      <strong className="font-bold">Alex:</strong> Our five-minute kitchen debrief
                      before taking off our shoes.
                    </p>
                  </div>
                </div>
              </motion.div>

              <div aria-hidden="true" className="my-1.5 flex justify-center md:my-2">
                <motion.svg
                  viewBox="0 0 33 36"
                  fill="none"
                  initial={prefersReducedMotion ? false : "hidden"}
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  className="h-[30px] w-auto md:h-[36px]"
                >
                  <defs>
                    <mask id="ai-flow-arrow-mask">
                      <motion.line
                        variants={{
                          hidden: { pathLength: 0 },
                          visible: { pathLength: 1, transition: smooth(0.32, 0.55) },
                        }}
                        x1="16.5"
                        y1="3"
                        x2="16.5"
                        y2="29.5"
                        stroke="white"
                        strokeWidth="6"
                        strokeLinecap="round"
                      />
                    </mask>
                  </defs>
                  <line
                    x1="16.5"
                    y1="3"
                    x2="16.5"
                    y2="29.5"
                    stroke="var(--color-ink)"
                    strokeWidth="2.1"
                    strokeDasharray="3.3 3.3"
                    strokeLinecap="round"
                    mask="url(#ai-flow-arrow-mask)"
                  />
                  <motion.path
                    variants={{
                      hidden: { opacity: 0, y: -4 },
                      visible: { opacity: 1, y: 0, transition: bouncy(0.54) },
                    }}
                    d="M10.7 23.7 L16.5 30.3 L22.2 23.7"
                    stroke="var(--color-ink)"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </motion.svg>
              </div>

              <motion.div
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.96 }
                }
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={smooth(0.48, 0.72)}
                className="rounded-[22px] bg-yellow p-4 md:rounded-[26px] md:p-5 xl:rounded-[28px] xl:p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-[28px] items-center gap-1.5 rounded-pill bg-cream px-3.5 font-body text-[10.5px] font-bold uppercase leading-none tracking-[0.065em] text-ink md:h-[30px] md:px-4 md:text-[11px]">
                    <span aria-hidden="true">✦</span>
                    <span className="sm:hidden">Warm Reflection</span>
                    <span className="hidden sm:inline">Warm Spark Reflection</span>
                  </span>

                  <span className="inline-flex h-[28px] items-center rounded-pill bg-ink px-3.5 font-body text-[10.5px] font-bold uppercase leading-none tracking-[0.07em] text-cream md:h-[30px] md:px-4 md:text-[11px]">
                    Plus
                  </span>
                </div>

                <p className="mt-3 font-display text-[15px] font-bold leading-[22px] text-ink md:mt-3.5 md:text-[17.5px] md:leading-[25px] xl:text-[18.5px] xl:leading-[26px]">
                  <span className="sm:hidden">
                    “You both treasure quiet, unhurried anchors — slow mornings and gentle evening
                    check-ins.”
                  </span>
                  <span className="hidden sm:inline">
                    “You both treasure the quiet, unhurried anchors of your day — slow mornings and
                    gentle evening check-ins. Want to protect one this weekend?”
                  </span>
                </p>

                <div className="mt-3.5 flex flex-wrap gap-2.5 md:mt-4">
                  <motion.button
                    type="button"
                    aria-pressed={keptInDiary}
                    onClick={() => setKeptInDiary((prev) => !prev)}
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                    transition={SPRING_HOVER}
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-pill bg-ink px-4 font-body text-[12px] font-bold leading-none text-cream md:min-h-[42px] md:px-5 md:text-[13px]"
                  >
                    <span aria-hidden="true">{keptInDiary ? "✓" : "♡"}</span>
                    <span className="sm:hidden">
                      {keptInDiary ? "Kept in Diary" : "Keep in Diary"}
                    </span>
                    <span className="hidden sm:inline">
                      {keptInDiary ? "Kept in Heart Diary" : "Keep in Heart Diary"}
                    </span>
                  </motion.button>

                  <motion.button
                    type="button"
                    aria-pressed={plannedSunday}
                    onClick={() => setPlannedSunday((prev) => !prev)}
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                    transition={SPRING_HOVER}
                    className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-pill border-2 bg-cream px-4 font-body text-[12px] font-bold leading-none text-ink transition-[border-color,box-shadow] duration-200 ease-enter md:min-h-[42px] md:px-5 md:text-[13px] ${
                      plannedSunday
                        ? "border-ink shadow-sticker-sm"
                        : "border-transparent hover:border-ink/35"
                    }`}
                  >
                    {plannedSunday ? (
                      <span aria-hidden="true">✓</span>
                    ) : (
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                        className="size-3.5 shrink-0"
                      >
                        <rect
                          x="2.25"
                          y="3.25"
                          width="11.5"
                          height="10.5"
                          rx="2.4"
                          stroke="var(--color-ink)"
                          strokeWidth="1.5"
                        />
                        <line
                          x1="2.25"
                          y1="6.75"
                          x2="13.75"
                          y2="6.75"
                          stroke="var(--color-ink)"
                          strokeWidth="1.5"
                        />
                        <line
                          x1="5.5"
                          y1="1.75"
                          x2="5.5"
                          y2="4.25"
                          stroke="var(--color-ink)"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                        <line
                          x1="10.5"
                          y1="1.75"
                          x2="10.5"
                          y2="4.25"
                          stroke="var(--color-ink)"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    )}
                    <span className="sm:hidden">
                      {plannedSunday ? "Planned!" : "Plan Sunday"}
                    </span>
                    <span className="hidden sm:inline">
                      {plannedSunday ? "Added to Tiny Planner" : "Plan Sunday matcha"}
                    </span>
                  </motion.button>
                </div>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={smooth(0.58, 0.7)}
                className="mt-4 rounded-[22px] bg-cream p-4 md:mt-5 md:rounded-[24px] md:px-5 md:py-[18px] xl:rounded-[26px]"
              >
                <p className="font-body text-[10.5px] font-bold uppercase leading-tight tracking-[0.065em] text-muted xl:text-[11px] xl:tracking-[0.075em]">
                  <span className="sm:hidden">Spark Magic · 3 chips → 3 ideas</span>
                  <span className="hidden sm:inline">
                    Spark Magic · 3 chips → 3 realistic ideas (Free &amp; Plus)
                  </span>
                </p>

                <div
                  role="group"
                  aria-label="Preview Spark Magic idea presets"
                  className="mt-3 flex flex-wrap items-center gap-2 xl:gap-2.5"
                >
                  {SPARK_MAGIC_PRESETS.map((preset) => {
                    const isActive = activePresetId === preset.id;

                    return (
                      <motion.button
                        key={preset.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setActivePresetId(preset.id)}
                        whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                        whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                        transition={SPRING_HOVER}
                        className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-pill border-2 px-3.5 font-body text-[12px] font-bold leading-none text-ink transition-[border-color,box-shadow] duration-200 ease-enter md:min-h-[40px] md:px-4 md:text-[13px] ${preset.surfaceClass} ${
                          isActive
                            ? "border-ink shadow-sticker-sm"
                            : "border-transparent hover:border-ink/35"
                        }`}
                      >
                        {preset.id === "time" && (
                          <svg
                            viewBox="0 0 16 16"
                            fill="none"
                            aria-hidden="true"
                            className="size-3.5 shrink-0"
                          >
                            <circle
                              cx="8"
                              cy="8"
                              r="5.75"
                              stroke="var(--color-ink)"
                              strokeWidth="1.5"
                            />
                            <path
                              d="M8 5V8.25L10.25 9.5"
                              stroke="var(--color-ink)"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}
                        {preset.id === "energy" && <span aria-hidden="true">✦</span>}
                        {preset.id === "budget" && <span aria-hidden="true">♡</span>}
                        <span>{preset.label}</span>
                      </motion.button>
                    );
                  })}

                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={activePreset.id}
                      aria-live="polite"
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 6, scale: 0.95 }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: -6, scale: 0.95 }
                      }
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.22, ease: EASE_CALM }
                      }
                      className="inline-flex min-h-[38px] items-center rounded-pill bg-green px-4 font-body text-[12px] font-bold leading-none text-ink md:min-h-[40px] md:px-5 md:text-[13px]"
                    >
                      {activePreset.idea}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, scale: 0.55, y: 12, rotate: -18 }
            }
            whileInView={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={bouncy(0.38)}
            className="absolute top-0.5 right-7 z-20 hidden xl:block"
          >
            <motion.svg
              viewBox="0 0 84 84"
              fill="none"
              aria-hidden="true"
              whileHover={prefersReducedMotion ? undefined : { y: -4, rotate: 12, scale: 1.07 }}
              transition={SPRING_HOVER}
              className="size-[84px] overflow-visible select-none"
            >
              <circle
                cx="42"
                cy="42"
                r="32.85"
                fill="var(--color-yellow)"
                stroke="var(--color-ink)"
                strokeWidth="2.74"
              />
              <path
                d="M42 20.1 L46.56 35.6 L62.09 40.17 L46.56 44.74 L42 60.26 L37.43 44.74 L21.91 40.17 L37.43 35.6 Z"
                fill="var(--color-cream)"
                stroke="var(--color-ink)"
                strokeWidth="2.37"
                strokeLinejoin="round"
              />
              <circle
                cx="65.75"
                cy="20.1"
                r="6.4"
                fill="var(--color-pink)"
                stroke="var(--color-ink)"
                strokeWidth="2"
              />
              <circle
                cx="18.24"
                cy="63.9"
                r="5"
                fill="var(--color-green)"
                stroke="var(--color-ink)"
                strokeWidth="2"
              />
            </motion.svg>
          </motion.div>
        </div>
      </div>

      <div aria-hidden="true" className="mt-4 flex justify-center md:mt-5 lg:mt-7">
        <motion.svg
          viewBox="0 0 260 101"
          fill="none"
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="h-auto w-[150px] sm:w-[175px] md:w-[200px] lg:w-[260px]"
        >
          <defs>
            <mask id="ai-ribbon-reveal">
              <motion.path
                variants={{
                  hidden: { pathLength: 0 },
                  visible: {
                    pathLength: 1,
                    transition: prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.85, delay: 0.15, ease: EASE_CALM },
                  },
                }}
                d="M130 5.8 C79.4 39.7 180.6 61.4 130 95.3"
                stroke="white"
                strokeWidth="8"
                strokeLinecap="round"
              />
            </mask>
          </defs>
          <path
            d="M130 5.8 C79.4 39.7 180.6 61.4 130 95.3"
            stroke="var(--color-ink)"
            strokeOpacity="0.22"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray="6.5 6.5"
            mask="url(#ai-ribbon-reveal)"
          />
          <motion.circle
            variants={{
              hidden: { scale: 0, opacity: 0 },
              visible: { scale: 1, opacity: 1, transition: bouncy(0.5) },
            }}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            cx="130"
            cy="50.6"
            r="4.5"
            fill="var(--color-green)"
            stroke="var(--color-ink)"
            strokeWidth="1.5"
          />
        </motion.svg>
      </div>
    </section>
  );
};

export default ThoughtfulAiSection;
