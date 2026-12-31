import { motion, useReducedMotion } from "motion/react";
import { ECOSYSTEM_LOOP_STEPS } from "../../interfaces";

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
  hover: { rotate: -7, scale: 1.08, transition: SPRING_HOVER },
};

const VIEWPORT_ONCE = { once: true, amount: "some" } as const;

const EcosystemLoopSection = () => {
  const prefersReducedMotion = useReducedMotion();

  const smooth = (delay: number, duration = 0.72) =>
    prefersReducedMotion
      ? { duration: 0 }
      : { duration, delay, ease: EASE_CALM };

  const bouncy = (delay: number) =>
    prefersReducedMotion ? { duration: 0 } : { ...SPRING_BOUNCY, delay };

  return (
    <section
      id="ecosystem-loop"
      aria-labelledby="ecosystem-loop-heading"
      className="relative mx-auto mt-1 w-full max-w-[1296px] scroll-mt-24 pb-2 md:mt-4 md:pb-2 lg:mt-6 lg:pb-3"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={smooth(0.04, 0.8)}
        className="relative overflow-hidden rounded-[32px] bg-ink px-5 pt-[26px] pb-6 md:rounded-[40px] md:px-8 md:pt-9 md:pb-8 lg:rounded-[48px] lg:px-10 lg:pt-11 lg:pb-12 xl:px-14 xl:pt-[54px] xl:pb-[60px]"
      >
        <motion.div
          aria-hidden="true"
          initial={
            prefersReducedMotion ? false : { scale: 0.55, x: -24, y: -24, opacity: 0 }
          }
          whileInView={{ scale: 1, x: 0, y: 0, opacity: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={bouncy(0.18)}
          className="pointer-events-none absolute -top-[60px] -left-[60px] size-[180px] rounded-full bg-indigo/22 md:-top-[80px] md:-left-[80px] md:size-[260px] lg:-top-[100px] lg:-left-[100px] lg:size-[340px] lg:bg-indigo/16"
        />
        <motion.div
          aria-hidden="true"
          initial={
            prefersReducedMotion ? false : { scale: 0.55, x: 24, y: 24, opacity: 0 }
          }
          whileInView={{ scale: 1, x: 0, y: 0, opacity: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={bouncy(0.28)}
          className="pointer-events-none absolute -right-[62px] -bottom-[29px] size-[180px] rounded-full bg-pink/22 md:-right-[96px] md:-bottom-[52px] md:size-[280px] lg:-right-[124px] lg:-bottom-[120px] lg:size-[360px] lg:bg-pink/16"
        />

        <div className="relative z-10">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={smooth(0.1, 0.6)}
            className="font-body text-[10.5px] font-bold uppercase leading-[15px] tracking-[0.06em] text-yellow md:text-[11.5px] md:leading-[16px] md:tracking-[0.08em] xl:text-[12px] xl:tracking-[0.115em]"
          >
            How everything connects
          </motion.p>

          <motion.h2
            id="ecosystem-loop-heading"
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="mt-1.5 max-w-[1180px] font-display text-[25px] font-bold leading-[30px] tracking-[-0.028em] text-cream md:mt-2 md:text-[34px] md:leading-[40px] md:tracking-[-0.03em] lg:text-[40px] lg:leading-[46px] xl:mt-3.5 xl:text-[44px] xl:leading-[50px] xl:tracking-[-0.03em]"
          >
            <span className="block overflow-hidden pb-1.5 -mb-1.5">
              <motion.span
                variants={{
                  hidden: { opacity: 0, y: "105%", rotate: 1 },
                  visible: {
                    opacity: 1,
                    y: "0%",
                    rotate: 0,
                    transition: smooth(0.16, 0.76),
                  },
                }}
                className="inline-block origin-left"
              >
                One little spark can turn into a whole weekend.
              </motion.span>
            </span>
          </motion.h2>

          <ol className="mt-5 grid grid-cols-1 gap-3 md:mt-6 md:grid-cols-3 md:gap-[17px] lg:mt-10 lg:grid-cols-[minmax(0,1fr)_40px_minmax(0,1fr)_40px_minmax(0,1fr)] lg:items-stretch lg:gap-3 xl:mt-[50px] xl:grid-cols-[minmax(0,1fr)_44px_minmax(0,1fr)_44px_minmax(0,1fr)] xl:gap-3.5">
            {ECOSYSTEM_LOOP_STEPS.map((step, index) => (
              <li key={step.id} className="contents">
                <motion.article
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, y: 26, scale: 0.96 }
                  }
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={VIEWPORT_ONCE}
                  transition={smooth(0.22 + index * 0.14, 0.72)}
                  className="flex"
                >
                  <motion.div
                    initial="rest"
                    whileHover={prefersReducedMotion ? undefined : "hover"}
                    variants={{
                      rest: { y: 0 },
                      hover: { y: -5, transition: SPRING_HOVER },
                    }}
                    className={`flex w-full flex-col rounded-[22px] p-4 text-ink md:min-h-[312px] md:rounded-[26px] md:px-4 md:pt-[18px] md:pb-6 lg:min-h-[280px] lg:rounded-[32px] lg:p-5 xl:min-h-[296px] xl:p-[26px] ${step.surfaceClass}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex h-6 items-center rounded-pill bg-cream px-2.5 font-body text-[9px] font-bold uppercase leading-none tracking-[0.04em] whitespace-nowrap text-ink md:h-[26px] md:px-2.5 lg:h-8 lg:bg-ink lg:px-3 lg:text-[10px] lg:tracking-[0.06em] lg:text-cream xl:px-4 xl:text-[11px] xl:tracking-[0.07em] min-[1400px]:px-5">
                        <span className="md:hidden xl:inline">{step.tagFull}</span>
                        <span className="hidden md:inline xl:hidden">
                          {step.tagTablet}
                        </span>
                      </span>

                      <motion.div
                        aria-hidden="true"
                        variants={ICON_WIGGLE_VARIANTS}
                        className="shrink-0"
                      >
                        {step.id === "dream" && (
                          <svg
                            viewBox="0 0 82 82"
                            fill="none"
                            className="size-[40px] overflow-visible select-none lg:size-[44px] xl:size-[54px] min-[1400px]:size-[58px]"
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
                          </svg>
                        )}

                        {step.id === "plan" && (
                          <svg
                            viewBox="0 0 86 86"
                            fill="none"
                            className="size-[40px] overflow-visible select-none lg:size-[44px] xl:size-[54px] min-[1400px]:size-[58px]"
                          >
                            <g transform="translate(43 43) rotate(8) translate(-43 -43)">
                              <rect
                                x="13"
                                y="17"
                                width="60"
                                height="52"
                                rx="13"
                                fill="var(--color-cream)"
                                stroke="var(--color-ink)"
                                strokeWidth="3.2"
                              />
                              <rect
                                x="14.5"
                                y="18.5"
                                width="57"
                                height="11"
                                rx="4.3"
                                fill="var(--color-pink)"
                              />
                              <line
                                x1="13"
                                y1="30"
                                x2="73"
                                y2="30"
                                stroke="var(--color-ink)"
                                strokeWidth="3.2"
                              />
                              <rect
                                x="26"
                                y="9"
                                width="6.4"
                                height="15"
                                rx="3.2"
                                fill="var(--color-cream)"
                                stroke="var(--color-ink)"
                                strokeWidth="2.7"
                              />
                              <rect
                                x="53.6"
                                y="9"
                                width="6.4"
                                height="15"
                                rx="3.2"
                                fill="var(--color-cream)"
                                stroke="var(--color-ink)"
                                strokeWidth="2.7"
                              />
                              <rect
                                x="22.5"
                                y="39"
                                width="19.3"
                                height="19.3"
                                rx="4.3"
                                fill="var(--color-green)"
                              />
                              <path
                                d="M27.2 49 L30.8 53.2 L38.6 44.5"
                                stroke="var(--color-ink)"
                                strokeWidth="3.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <circle
                                cx="55.5"
                                cy="49"
                                r="7.5"
                                fill="var(--color-indigo)"
                              />
                            </g>
                          </svg>
                        )}

                        {step.id === "keep" && (
                          <svg
                            viewBox="0 0 84 84"
                            fill="none"
                            className="size-[40px] overflow-visible select-none lg:size-[44px] xl:size-[54px] min-[1400px]:size-[58px]"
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
                          </svg>
                        )}
                      </motion.div>
                    </div>

                    <h3 className="-mt-1 font-display text-[19.5px] font-bold leading-[24px] tracking-[-0.02em] text-ink md:mt-11 md:text-[22px] md:leading-[27px] lg:mt-10 lg:text-[26px] lg:leading-[32px] xl:mt-[44px] xl:text-[30px] xl:leading-[38px]">
                      {step.title}
                    </h3>

                    <p className="mt-1 font-body text-[12.5px] leading-[17.5px] text-ink md:mt-2.5 md:text-[13.5px] md:leading-[19.5px] lg:mt-2 lg:text-[14.5px] lg:leading-[22px] xl:text-[15.5px] xl:leading-[23px]">
                      <span className="md:hidden">{step.descriptionMobile}</span>
                      <span className="hidden md:inline lg:hidden">
                        {step.descriptionTablet}
                      </span>
                      <span className="hidden lg:inline">
                        {step.descriptionDesktop}
                      </span>
                    </p>
                  </motion.div>
                </motion.article>

                {index < ECOSYSTEM_LOOP_STEPS.length - 1 && (
                  <motion.div
                    aria-hidden="true"
                    initial={
                      prefersReducedMotion
                        ? false
                        : { opacity: 0, scale: 0.65, x: -8 }
                    }
                    whileInView={{ opacity: 1, scale: 1, x: 0 }}
                    viewport={VIEWPORT_ONCE}
                    transition={bouncy(0.32 + index * 0.14)}
                    className="hidden size-10 items-center justify-center self-center justify-self-center rounded-full bg-cream font-display text-[18px] font-bold leading-none text-ink lg:flex xl:size-11 xl:text-[20px]"
                  >
                    →
                  </motion.div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </motion.div>
    </section>
  );
};

export default EcosystemLoopSection;
