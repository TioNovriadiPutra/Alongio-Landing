import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ABOUT_PRINCIPLES_CONTENT } from "../../interfaces";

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

const AboutPrinciplesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: "some" });
  const prefersReducedMotion = useReducedMotion();

  const revealed = prefersReducedMotion || isInView;

  const smooth = (delay: number, duration = 0.72) =>
    prefersReducedMotion
      ? { duration: 0 }
      : { duration, delay, ease: EASE_CALM };

  const bouncy = (delay: number) =>
    prefersReducedMotion ? { duration: 0 } : { ...SPRING_BOUNCY, delay };

  return (
    <section
      ref={sectionRef}
      id="principles"
      aria-labelledby="principles-heading"
      className="relative mx-auto mt-4 w-full max-w-[1296px] scroll-mt-24 pb-6 md:mt-5 md:pb-8 lg:mt-4 lg:pb-10"
    >
      <motion.p
        initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
        animate={revealed ? { opacity: 1, y: 0 } : undefined}
        transition={smooth(0.06, 0.6)}
        className="font-body text-[11px] font-bold uppercase leading-[15px] tracking-[0.06em] text-muted md:text-[12px] md:leading-[16px] md:tracking-[0.08em] lg:tracking-[0.108em]"
      >
        {ABOUT_PRINCIPLES_CONTENT.eyebrow}
      </motion.p>

      <h2
        id="principles-heading"
        className="mt-1.5 max-w-[920px] font-display text-[29px] font-bold leading-[34px] tracking-[-0.031em] text-ink md:mt-2 md:text-[38px] md:leading-[44px] md:tracking-[-0.029em] lg:mt-3 lg:text-[42px] lg:leading-[48px] xl:text-[44px] xl:leading-[50px] xl:tracking-[-0.03em]"
      >
        <span className="block overflow-hidden pb-1.5 -mb-1.5">
          <motion.span
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: "105%", rotate: 1 }
            }
            animate={revealed ? { opacity: 1, y: "0%", rotate: 0 } : undefined}
            transition={smooth(0.12, 0.76)}
            className="block origin-left"
          >
            {ABOUT_PRINCIPLES_CONTENT.heading}
          </motion.span>
        </span>
      </h2>

      <ol className="mt-5 grid grid-cols-1 gap-3.5 md:mt-7 md:grid-cols-2 md:gap-5 lg:mt-10 lg:grid-cols-3 lg:gap-[30px]">
        {ABOUT_PRINCIPLES_CONTENT.items.map((item, index) => (
          <li key={item.id} className={`flex ${item.spanClass ?? ""}`}>
            <motion.article
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: 26, scale: 0.96 }
              }
              animate={revealed ? { opacity: 1, y: 0, scale: 1 } : undefined}
              transition={smooth(0.2 + index * 0.12, 0.74)}
              className="flex w-full"
            >
              <motion.div
                whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                transition={SPRING_HOVER}
                className={`flex w-full flex-col px-[22px] py-[22px] text-ink md:px-[26px] md:py-[26px] lg:min-h-[304px] lg:p-7 xl:min-h-[326px] xl:p-[30px] ${item.surfaceClass} ${item.cornerClass}`}
              >
                <motion.span
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, scale: 0.86, y: -6 }
                  }
                  animate={
                    revealed ? { opacity: 1, scale: 1, y: 0 } : undefined
                  }
                  transition={bouncy(0.3 + index * 0.1)}
                  className="inline-flex min-h-[28px] w-fit items-center rounded-pill bg-cream px-3.5 font-body text-[10px] font-bold uppercase leading-none tracking-[0.04em] text-ink md:min-h-[30px] md:px-4 md:text-[10.5px] md:tracking-[0.055em] lg:min-h-[32px] lg:px-[18px] lg:text-[11px] lg:tracking-[0.072em]"
                >
                  {item.tag}
                </motion.span>

                <h3
                  className={`mt-4 font-display text-[21px] font-bold leading-[26px] tracking-[-0.02em] text-ink md:mt-6 lg:mt-8 lg:text-[24px] lg:leading-[30px] xl:text-[27px] xl:leading-[33px] ${
                    item.breakAtTablet
                      ? "md:text-[24px] md:leading-[30px]"
                      : "md:text-[26px] md:leading-[32px]"
                  }`}
                >
                  {item.titleLines[0]}
                  {item.breakAtTablet ? (
                    <>
                      <span className="md:hidden"> </span>
                      <br className="hidden md:block" />
                    </>
                  ) : (
                    <>
                      <span className="lg:hidden"> </span>
                      <br className="hidden lg:block" />
                    </>
                  )}
                  {item.titleLines[1]}
                </h3>

                <p
                  className={`mt-2.5 font-body text-[13.5px] leading-[20px] text-ink md:mt-3.5 lg:mt-5 lg:max-w-none lg:text-[15px] lg:leading-[23px] xl:text-[15.5px] xl:leading-[24px] ${
                    item.breakAtTablet
                      ? "md:text-[14.5px] md:leading-[22px]"
                      : "md:max-w-[580px] md:text-[15px] md:leading-[23px]"
                  }`}
                >
                  {item.body}
                </p>
              </motion.div>
            </motion.article>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default AboutPrinciplesSection;
