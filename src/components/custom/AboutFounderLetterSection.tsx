import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ABOUT_FOUNDER_LETTER_CONTENT } from "../../interfaces";
import { SoloMascot } from "../shared";

const EASE_CALM: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Unhurried, playful springs aligned with Alongio's section benchmarks.
const SPRING_BOUNCY = {
  type: "spring" as const,
  stiffness: 205,
  damping: 16,
  mass: 0.95,
};

const AboutFounderLetterSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const ribbonRef = useRef<HTMLDivElement>(null);
  const isSectionInView = useInView(sectionRef, { once: true, amount: "some" });
  const isRibbonInView = useInView(ribbonRef, { once: true, amount: "some" });
  const prefersReducedMotion = useReducedMotion();

  const smooth = (delay: number, duration = 0.72) =>
    prefersReducedMotion
      ? { duration: 0 }
      : { duration, delay, ease: EASE_CALM };

  const bouncy = (delay: number) =>
    prefersReducedMotion ? { duration: 0 } : { ...SPRING_BOUNCY, delay };

  const revealed = prefersReducedMotion || isSectionInView;
  const ribbonRevealed = prefersReducedMotion || isRibbonInView;

  return (
    <section
      ref={sectionRef}
      id="founder-letter"
      aria-labelledby="founder-letter-heading"
      className="relative mx-auto mt-2 w-full max-w-[1296px] scroll-mt-24 pb-4 md:mt-3 lg:mt-2 lg:pb-2"
    >
      <motion.div
        initial={
          prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.98 }
        }
        animate={revealed ? { opacity: 1, y: 0, scale: 1 } : undefined}
        transition={smooth(0.04, 0.8)}
        className="relative overflow-hidden rounded-[32px] bg-lavender px-5 pt-[26px] pb-6 md:rounded-[40px] md:px-8 md:pt-[34px] md:pb-8 lg:rounded-[48px] lg:px-10 lg:py-10 xl:px-16 xl:py-14"
      >
        <motion.div
          aria-hidden="true"
          initial={
            prefersReducedMotion
              ? false
              : { scale: 0.55, x: 24, y: -24, opacity: 0 }
          }
          animate={
            revealed ? { scale: 1, x: 0, y: 0, opacity: 1 } : undefined
          }
          transition={bouncy(0.18)}
          className="pointer-events-none absolute -top-[60px] -right-[52px] size-[200px] rounded-full bg-yellow/40 md:-top-[100px] md:-right-[76px] md:size-[300px] md:bg-yellow/45 lg:-top-[120px] lg:-right-[104px] lg:size-[380px]"
        />
        <motion.div
          aria-hidden="true"
          initial={
            prefersReducedMotion
              ? false
              : { scale: 0.55, x: -24, y: 24, opacity: 0 }
          }
          animate={
            revealed ? { scale: 1, x: 0, y: 0, opacity: 1 } : undefined
          }
          transition={bouncy(0.26)}
          className="pointer-events-none absolute -bottom-[28px] -left-[70px] size-[200px] rounded-full bg-pink/30 md:-bottom-[2px] md:-left-[90px] md:size-[280px] md:bg-pink/35 lg:-bottom-[114px] lg:-left-[100px] lg:size-[340px] lg:bg-pink/25"
        />

        <div className="relative z-10 grid grid-cols-1 gap-5 md:gap-6 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[340px_minmax(0,1fr)] xl:gap-11">
          <div className="flex flex-col justify-between lg:py-2">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <motion.span
                    initial={
                      prefersReducedMotion
                        ? false
                        : { opacity: 0, y: -10, scale: 0.88 }
                    }
                    animate={
                      revealed ? { opacity: 1, y: 0, scale: 1 } : undefined
                    }
                    transition={bouncy(0.1)}
                    className="inline-flex min-h-[28px] items-center rounded-pill bg-cream px-3.5 font-body text-[10.5px] font-bold uppercase leading-none tracking-[0.05em] text-ink md:min-h-[32px] md:px-4 md:text-[11px] md:tracking-[0.06em] lg:min-h-[34px] lg:px-5 lg:text-[11.5px] lg:tracking-[0.078em]"
                  >
                    {ABOUT_FOUNDER_LETTER_CONTENT.tag}
                  </motion.span>

                  <h2
                    id="founder-letter-heading"
                    className="mt-3.5 font-display text-[28px] font-bold leading-[33px] tracking-[-0.032em] text-ink md:text-[40px] md:leading-[46px] md:tracking-[-0.03em] lg:mt-5 lg:text-[42px] lg:leading-[47px] xl:text-[48px] xl:leading-[53px] xl:tracking-[-0.031em]"
                  >
                    {ABOUT_FOUNDER_LETTER_CONTENT.titleLines.map(
                      (line, index) => (
                        <span
                          key={line}
                          className="block overflow-hidden pb-1.5 -mb-1.5"
                        >
                          <motion.span
                            initial={
                              prefersReducedMotion
                                ? false
                                : { opacity: 0, y: "105%", rotate: 1.3 }
                            }
                            animate={
                              revealed
                                ? { opacity: 1, y: "0%", rotate: 0 }
                                : undefined
                            }
                            transition={smooth(0.16 + index * 0.1, 0.76)}
                            className="block origin-left"
                          >
                            {line}
                          </motion.span>
                        </span>
                      ),
                    )}
                  </h2>
                </div>

                <div className="-mt-1 shrink-0 lg:hidden">
                  <SoloMascot
                    animateOnView
                    entranceDelay={0.28}
                    className="w-[64px] min-[375px]:w-[74px] md:w-[111px]"
                  />
                </div>
              </div>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={revealed ? { opacity: 1, y: 0 } : undefined}
                transition={smooth(0.3, 0.7)}
                className="mt-3 max-w-[460px] font-body text-[14px] leading-[21px] text-ink md:text-[15.5px] md:leading-[23px] lg:mt-5 lg:max-w-[320px] lg:text-[16px] lg:leading-[25px]"
              >
                {ABOUT_FOUNDER_LETTER_CONTENT.sideNote}
              </motion.p>
            </div>

            <div className="mt-10 hidden pl-10 lg:block xl:pl-[60px]">
              <SoloMascot
                animateOnView
                entranceDelay={0.34}
                className="w-[116px] xl:w-[124px]"
              />
            </div>
          </div>

          <motion.article
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: 26, scale: 0.97 }
            }
            animate={revealed ? { opacity: 1, y: 0, scale: 1 } : undefined}
            transition={smooth(0.16, 0.8)}
            className="rounded-[24px] bg-cream px-5 py-6 md:rounded-[32px] md:px-8 md:py-[34px] lg:rounded-[36px] lg:px-10 lg:py-10 xl:px-12 xl:py-11"
          >
            <div className="space-y-4 md:space-y-5 lg:space-y-[22px]">
              {ABOUT_FOUNDER_LETTER_CONTENT.paragraphs.map((paragraph, index) => (
                <motion.p
                  key={paragraph}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={revealed ? { opacity: 1, y: 0 } : undefined}
                  transition={smooth(0.24 + index * 0.08, 0.7)}
                  className="font-body text-[14.5px] leading-[22.5px] text-ink md:text-[16.5px] md:leading-[26px] lg:text-[17px] lg:leading-[27px] xl:text-[18px] xl:leading-[29px]"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={revealed ? { opacity: 1, y: 0 } : undefined}
              transition={smooth(0.48, 0.68)}
              className="mt-5 border-t-[1.5px] border-ink/15 pt-4 md:mt-6 md:pt-5 lg:mt-10 lg:pt-6"
            >
              <p className="font-display text-[19px] font-bold leading-tight text-ink md:text-[21px] lg:text-[22px]">
                {ABOUT_FOUNDER_LETTER_CONTENT.signatureName}
              </p>
              <p className="mt-1.5 font-body text-[12.5px] leading-[18px] text-muted md:text-[14px] md:leading-[20px] lg:text-[14.5px]">
                {ABOUT_FOUNDER_LETTER_CONTENT.signatureRole}
              </p>
            </motion.div>
          </motion.article>
        </div>
      </motion.div>

      <div
        ref={ribbonRef}
        aria-hidden="true"
        className="mt-4 flex justify-center md:mt-5 lg:mt-7"
      >
        <svg
          viewBox="0 0 150 60"
          fill="none"
          className="h-auto w-[150px] md:hidden"
        >
          <defs>
            <mask id="about-letter-ribbon-mobile">
              <motion.path
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                animate={ribbonRevealed ? { pathLength: 1 } : undefined}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.9, delay: 0.12, ease: EASE_CALM }
                }
                d="M75 4 C104 23 46 35 75 55"
                stroke="white"
                strokeWidth="8"
                strokeLinecap="round"
              />
            </mask>
          </defs>
          <path
            d="M75 4 C104 23 46 35 75 55"
            stroke="var(--color-ink)"
            strokeOpacity="0.22"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeDasharray="5 5"
            mask="url(#about-letter-ribbon-mobile)"
          />
          <motion.circle
            initial={prefersReducedMotion ? false : { scale: 0, opacity: 0 }}
            animate={ribbonRevealed ? { scale: 1, opacity: 1 } : undefined}
            transition={bouncy(0.42)}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            cx="75"
            cy="29.5"
            r="3.2"
            fill="var(--color-pink)"
            stroke="var(--color-ink)"
            strokeWidth="1.2"
          />
        </svg>

        <svg
          viewBox="0 0 480 128"
          fill="none"
          className="hidden h-auto w-[340px] md:block lg:w-[480px]"
        >
          <defs>
            <mask id="about-letter-ribbon-desktop">
              <motion.path
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                animate={ribbonRevealed ? { pathLength: 1 } : undefined}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.95, delay: 0.12, ease: EASE_CALM }
                }
                d="M32 9.6 C96 84 368 44 448 118.4"
                stroke="white"
                strokeWidth="8"
                strokeLinecap="round"
              />
            </mask>
          </defs>
          <path
            d="M32 9.6 C96 84 368 44 448 118.4"
            stroke="var(--color-ink)"
            strokeOpacity="0.22"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeDasharray="7.2 7.2"
            mask="url(#about-letter-ribbon-desktop)"
          />
          <motion.circle
            initial={prefersReducedMotion ? false : { scale: 0, opacity: 0 }}
            animate={ribbonRevealed ? { scale: 1, opacity: 1 } : undefined}
            transition={bouncy(0.46)}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            cx="240"
            cy="64"
            r="5.6"
            fill="var(--color-pink)"
            stroke="var(--color-ink)"
            strokeWidth="1.6"
          />
        </svg>
      </div>
    </section>
  );
};

export default AboutFounderLetterSection;
