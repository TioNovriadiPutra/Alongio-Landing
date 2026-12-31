import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { PRIVACY_COMMITMENTS_CONTENT } from "../../interfaces";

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

const PrivacyCommitmentsSection = () => {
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
      id="at-a-glance"
      aria-labelledby="privacy-commitments-heading"
      className="relative mx-auto mt-2 w-full max-w-[1296px] scroll-mt-24 pb-10 md:mt-4 md:pb-12 lg:mt-4 lg:pb-14"
    >
      <motion.p
        initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
        animate={revealed ? { opacity: 1, y: 0 } : undefined}
        transition={smooth(0.06, 0.6)}
        className="font-body text-[11.5px] font-bold uppercase leading-[16px] tracking-[0.08em] text-muted md:text-[12px]"
      >
        {PRIVACY_COMMITMENTS_CONTENT.eyebrow}
      </motion.p>

      <h2
        id="privacy-commitments-heading"
        className="mt-2 max-w-[760px] font-display text-[26px] font-bold leading-[32px] tracking-[-0.028em] text-ink md:text-[32px] md:leading-[38px] lg:text-[36px] lg:leading-[42px]"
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
            {PRIVACY_COMMITMENTS_CONTENT.heading}
          </motion.span>
        </span>
      </h2>

      <ol className="mt-5 grid grid-cols-1 gap-3.5 md:mt-7 md:grid-cols-2 md:gap-4.5 lg:mt-8 lg:grid-cols-4 lg:gap-5">
        {PRIVACY_COMMITMENTS_CONTENT.items.map((item, index) => (
          <li key={item.id} className="flex">
            <motion.article
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: 24, scale: 0.96 }
              }
              animate={revealed ? { opacity: 1, y: 0, scale: 1 } : undefined}
              transition={smooth(0.18 + index * 0.09, 0.74)}
              className="flex w-full"
            >
              <motion.div
                whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                transition={SPRING_HOVER}
                className={`flex w-full flex-col p-5 text-ink md:p-6 ${item.surfaceClass} ${item.cornerClass}`}
              >
                <motion.span
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, scale: 0.85, y: -6 }
                  }
                  animate={
                    revealed ? { opacity: 1, scale: 1, y: 0 } : undefined
                  }
                  transition={bouncy(0.28 + index * 0.08)}
                  className="inline-flex h-[30px] w-[44px] items-center justify-center rounded-pill bg-cream font-display text-[13px] font-bold leading-none text-ink"
                >
                  {item.number}
                </motion.span>

                <h3 className="mt-3.5 font-display text-[19px] font-bold leading-[24px] tracking-[-0.02em] text-ink md:text-[20px] md:leading-[25px]">
                  {item.title}
                </h3>

                <p className="mt-2 font-body text-[14px] leading-[21px] text-ink">
                  {item.description}
                </p>
              </motion.div>
            </motion.article>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default PrivacyCommitmentsSection;
