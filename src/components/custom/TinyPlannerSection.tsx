import { motion, useReducedMotion } from "motion/react";
import tinyPlannerScreen from "../../assets/images/tiny-planner-overview.webp";
import { TINY_PLANNER_FEATURES, TOGETHER_GROWTH_PREVIEW } from "../../interfaces";
import { PhoneMockup } from "../shared";

const EASE_CALM: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Unhurried, playful springs aligned with HeroSection & TwoModesSection benchmarks.
const SPRING_BOUNCY = {
  type: "spring" as const,
  stiffness: 205,
  damping: 16,
  mass: 0.95,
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

const HEADING_LINES = ["Little plans,", "big days."] as const;

const VIEWPORT_ONCE = { once: true, amount: "some" } as const;

const TinyPlannerSection = () => {
  const prefersReducedMotion = useReducedMotion();

  const smooth = (delay: number, duration = 0.72) =>
    prefersReducedMotion
      ? { duration: 0 }
      : { duration, delay, ease: EASE_CALM };

  const bouncy = (delay: number) =>
    prefersReducedMotion ? { duration: 0 } : { ...SPRING_BOUNCY, delay };

  return (
    <section
      id="three-spaces"
      aria-labelledby="tiny-planner-heading"
      className="relative mx-auto mt-4 w-full max-w-[1296px] scroll-mt-24 pb-4 md:mt-6 lg:mt-4 lg:pb-2"
    >
      <div className="grid grid-cols-1 md:grid-cols-[326px_minmax(0,1fr)] md:items-center md:gap-x-7 lg:grid-cols-[460px_minmax(0,1fr)] lg:gap-x-12 xl:grid-cols-[580px_minmax(0,1fr)] xl:gap-x-[76px]">
        <div className="contents md:order-2 md:flex md:flex-col md:justify-center">
          <div className="order-1">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: -10, scale: 0.88 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={bouncy(0.06)}
              className="inline-flex h-[30px] items-center gap-2 rounded-pill bg-yellow px-4 font-body text-[11px] font-bold uppercase leading-none tracking-[0.065em] text-ink md:h-8 md:text-[11.5px] xl:h-[34px] xl:px-5 xl:text-[12px]"
            >
              <span aria-hidden="true" className="text-[9px]">
                ●
              </span>
              <span>Tiny Planner</span>
            </motion.div>

            <motion.h2
              id="tiny-planner-heading"
              initial={prefersReducedMotion ? false : "hidden"}
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="mt-3 font-display text-[31px] font-bold leading-[36px] tracking-[-0.032em] text-ink md:mt-3.5 md:text-[40px] md:leading-[45px] md:tracking-[-0.03em] lg:text-[46px] lg:leading-[50px] xl:mt-4 xl:text-[52px] xl:leading-[56px] xl:tracking-[-0.032em]"
            >
              {HEADING_LINES.map((line, index) => (
                <span
                  key={line}
                  className="inline-block overflow-hidden pb-1.5 -mb-1.5 md:block"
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
              Keep everyday errands, date plans, and gentle routines in one calm space — without
              loud red badges or harsh streak resets.
            </motion.p>
          </div>

          <ul className="order-3 mt-5 w-full space-y-3 md:mt-6 md:space-y-3.5 xl:mt-7 xl:max-w-[560px] xl:space-y-4">
            {TINY_PLANNER_FEATURES.map((item, index) => (
              <motion.li
                key={item.number}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={smooth(0.24 + index * 0.1, 0.7)}
              >
                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                  transition={SPRING_HOVER}
                  className="flex items-center gap-3.5 rounded-[22px] bg-cream-warm px-4 py-4 md:px-[18px] md:py-4 xl:gap-4 xl:rounded-[24px] xl:px-5 xl:py-[18px]"
                >
                  <span
                    aria-hidden="true"
                    className={`flex size-[38px] shrink-0 items-center justify-center rounded-[12px] font-display text-[13.5px] font-bold leading-none text-ink md:size-10 md:rounded-[13px] md:text-[14px] lg:rounded-[14px] xl:size-[42px] xl:text-[15px] ${item.desktopBadgeClass}`}
                  >
                    {item.number}
                  </span>

                  <div className="min-w-0">
                    <h3 className="font-display text-[15px] font-bold leading-[20px] text-ink lg:text-[17px] lg:leading-[22px] xl:text-[18px] xl:leading-[23px]">
                      <span className="xl:hidden">{item.titleCompact}</span>
                      <span className="hidden xl:inline">{item.titleDesktop}</span>
                    </h3>
                    <p className="mt-1 font-body text-[13px] leading-[19px] text-muted xl:text-[14px] xl:leading-[20px]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="relative order-2 mt-8 md:order-1 md:mt-0">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 30, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={smooth(0.08, 0.82)}
            aria-hidden="true"
            className="relative h-[518px] w-full overflow-hidden rounded-tl-[32px] rounded-tr-[140px] rounded-br-[32px] rounded-bl-[32px] bg-yellow md:h-[556px] md:rounded-tl-[40px] md:rounded-tr-[170px] md:rounded-br-[40px] md:rounded-bl-[40px] lg:h-[540px] lg:rounded-tl-[44px] lg:rounded-tr-[196px] lg:rounded-br-[44px] lg:rounded-bl-[44px] xl:h-[590px] xl:rounded-tl-[48px] xl:rounded-tr-[220px] xl:rounded-br-[48px] xl:rounded-bl-[48px]"
          >
            <motion.div
              initial={
                prefersReducedMotion ? false : { scale: 0.55, x: -24, y: -24, opacity: 0 }
              }
              whileInView={{ scale: 1, x: 0, y: 0, opacity: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={bouncy(0.24)}
              className="pointer-events-none absolute -top-[58px] -left-[52px] size-[210px] rounded-full bg-indigo/72 md:-top-[66px] md:-left-[56px] md:size-[230px] lg:-top-[80px] lg:-left-[60px] lg:size-[280px] xl:size-[340px]"
            />
            <motion.div
              initial={
                prefersReducedMotion ? false : { scale: 0.55, x: 24, y: 24, opacity: 0 }
              }
              whileInView={{ scale: 1, x: 0, y: 0, opacity: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={bouncy(0.34)}
              className="pointer-events-none absolute -right-[44px] -bottom-[64px] size-[200px] rounded-full bg-cream/55 md:-right-[42px] md:-bottom-[70px] md:size-[210px] lg:-right-[40px] lg:-bottom-[90px] lg:size-[220px] lg:bg-cream/50 xl:size-[260px]"
            />
          </motion.div>

          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 36, scale: 0.92, rotate: -1.8 }
            }
            whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { ...SPRING_PHONE, delay: 0.22 }
            }
            className="absolute -top-3.5 left-1/2 z-10 -translate-x-1/2 md:-top-2 lg:-top-8 xl:-top-[42px] xl:left-[138px] xl:translate-x-0"
          >
            <PhoneMockup
              src={tinyPlannerScreen}
              alt="Alongio Tiny Planner screen showing daily tasks, shared routines, and calendar check-ins"
              width={780}
              height={1688}
              className="h-[432px] w-[200px] md:h-[420px] md:w-[196px] lg:h-[516px] lg:w-[238px] xl:h-[602px] xl:w-[278px]"
              frameClassName="rounded-[28px] p-[6px] lg:rounded-[34px] lg:p-[7px] xl:rounded-[40px] xl:p-2"
              viewportClassName="rounded-[22px] lg:rounded-[27px] xl:rounded-[32px]"
              silhouetteClassName="translate-x-[9px] translate-y-[11px] rounded-[28px] lg:rounded-[34px] xl:translate-x-[10px] xl:translate-y-[12px] xl:rounded-[40px]"
            />
          </motion.div>

          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, scale: 0.6, y: 14, rotate: -14 }
            }
            whileInView={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={bouncy(0.42)}
            className="absolute top-2.5 left-3 z-20 md:top-3.5 md:left-2.5 lg:-top-1 lg:left-6 xl:-top-[5px] xl:left-[41px]"
          >
            <motion.svg
              viewBox="0 0 86 86"
              fill="none"
              aria-hidden="true"
              whileHover={prefersReducedMotion ? undefined : { y: -4, rotate: -6, scale: 1.07 }}
              transition={SPRING_HOVER}
              className="size-[58px] overflow-visible select-none md:size-[58px] lg:size-[72px] xl:size-[86px]"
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
                <circle cx="55.5" cy="49" r="7.5" fill="var(--color-indigo)" />
              </g>
            </motion.svg>
          </motion.div>

          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, scale: 0.55, y: 14, rotate: 18 }
            }
            whileInView={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={bouncy(0.5)}
            className="absolute top-2.5 right-4 z-20 md:top-5 md:right-3 lg:-top-3 lg:right-5 xl:-top-[18px] xl:right-[64px]"
          >
            <motion.svg
              viewBox="0 0 76 76"
              fill="none"
              aria-hidden="true"
              whileHover={prefersReducedMotion ? undefined : { y: -4, rotate: 10, scale: 1.08 }}
              transition={SPRING_HOVER}
              className="size-[52px] overflow-visible select-none md:size-[54px] lg:size-[66px] xl:size-[76px]"
            >
              <path
                d="M38 5.7 L46.55 25.65 L68.4 27.55 L51.3 41.8 L57 63.65 L38 52.25 L19 63.65 L24.7 41.8 L7.6 27.55 L29.45 25.65 Z"
                fill="var(--color-yellow)"
                stroke="var(--color-ink)"
                strokeWidth="2.85"
                strokeLinejoin="round"
              />
              <circle cx="32.3" cy="36.1" r="2.65" fill="var(--color-ink)" />
              <circle cx="43.7" cy="36.1" r="2.65" fill="var(--color-ink)" />
              <path
                d="M33.25 42.75 C36.42 45.92 39.58 45.92 42.75 42.75"
                stroke="var(--color-ink)"
                strokeWidth="2.66"
                strokeLinecap="round"
              />
            </motion.svg>
          </motion.div>

          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 24, scale: 0.82, rotate: -5 }
            }
            whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={bouncy(0.56)}
            className="absolute inset-x-4 bottom-4 z-20 mx-auto max-w-[318px] md:inset-x-[20px] md:bottom-5 md:max-w-[286px] lg:inset-x-auto lg:-right-4 lg:bottom-4 lg:mx-0 lg:w-[276px] lg:max-w-none xl:-right-[22px] xl:-bottom-[5px] xl:w-[298px]"
          >
            <div className="-rotate-1 rounded-[20px] bg-green px-4 py-3 transition-transform duration-300 ease-enter hover:-translate-y-1 hover:rotate-0 motion-reduce:hover:translate-y-0 motion-reduce:hover:-rotate-1 md:rounded-[22px] md:px-[18px] md:py-3.5 xl:rotate-2 xl:rounded-[24px] xl:px-5 xl:py-4 xl:motion-reduce:hover:rotate-2">
              <p className="font-body text-[10px] font-bold uppercase leading-tight tracking-[0.06em] text-ink md:text-[10.5px] xl:text-[11px] xl:tracking-[0.08em]">
                {TOGETHER_GROWTH_PREVIEW.eyebrow}
              </p>
              <p className="mt-1 font-display text-[15px] font-bold leading-snug text-ink xl:mt-1.5 xl:text-[17px]">
                {TOGETHER_GROWTH_PREVIEW.summary}
              </p>

              <motion.div
                role="progressbar"
                aria-label="Together Growth monthly shared check-in progress"
                aria-valuenow={TOGETHER_GROWTH_PREVIEW.progressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                initial={prefersReducedMotion ? false : "hidden"}
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                className="mt-2 h-2.5 w-full overflow-hidden rounded-pill bg-cream md:mt-2.5 md:h-[11px] xl:mt-2.5 xl:h-3"
              >
                <motion.div
                  variants={{
                    hidden: { x: "-100%" },
                    visible: { x: "0%", transition: smooth(0.55, 0.95) },
                  }}
                  style={{ width: `${TOGETHER_GROWTH_PREVIEW.progressPercent}%` }}
                  className="h-full rounded-pill bg-ink"
                />
              </motion.div>

              <p className="mt-1.5 font-body text-[11px] font-medium leading-snug text-ink xl:text-[11.5px]">
                {TOGETHER_GROWTH_PREVIEW.note}
              </p>
            </div>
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
            <mask id="planner-ribbon-reveal">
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
            mask="url(#planner-ribbon-reveal)"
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

export default TinyPlannerSection;
