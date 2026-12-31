import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FAQ_ITEMS } from "../../interfaces";
import { SoloMascot } from "../shared";

const EASE_CALM: [number, number, number, number] = [0.22, 1, 0.36, 1];

const SPRING_ICON = {
  type: "spring" as const,
  stiffness: 280,
  damping: 20,
};

const HEADING_LINES = ["Good questions,", "honest answers."] as const;

const VIEWPORT_ONCE = { once: true, amount: "some" } as const;

const FaqSection = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const smooth = (delay: number, duration = 0.72) =>
    prefersReducedMotion
      ? { duration: 0 }
      : { duration, delay, ease: EASE_CALM };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative mx-auto mt-12 w-full max-w-[1296px] scroll-mt-24 pb-2 md:mt-16 md:pb-3 lg:mt-[96px] lg:pb-4"
    >
      <div className="grid grid-cols-1 gap-5 md:gap-7 lg:grid-cols-[340px_minmax(0,1fr)] lg:items-start lg:gap-10 xl:grid-cols-[420px_minmax(0,1fr)] xl:gap-[56px]">
        <div className="lg:pt-4">
          <div className="flex items-start justify-between gap-3 md:gap-6 lg:block">
            <div className="min-w-0">
              <motion.h2
                id="faq-heading"
                initial={prefersReducedMotion ? false : "hidden"}
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                className="font-display text-[27px] font-bold leading-[32px] tracking-[-0.03em] text-ink md:text-[40px] md:leading-[46px] lg:text-[42px] lg:leading-[48px] xl:text-[44px] xl:leading-[50px]"
              >
                {HEADING_LINES.map((line, index) => (
                  <span key={line} className="block overflow-hidden pb-1 -mb-1">
                    <motion.span
                      variants={{
                        hidden: { opacity: 0, y: "105%", rotate: 1.2 },
                        visible: {
                          opacity: 1,
                          y: "0%",
                          rotate: 0,
                          transition: smooth(0.08 + index * 0.1, 0.74),
                        },
                      }}
                      className="inline-block origin-left"
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </motion.h2>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={smooth(0.24, 0.68)}
                className="mt-3 hidden max-w-[520px] font-body text-[15.5px] leading-[24px] text-muted md:block lg:mt-4 lg:max-w-[386px] lg:text-[16px] lg:leading-[26px] xl:text-[17px] xl:leading-[27px]"
              >
                Everything you want to know about privacy, solo mode, gentle AI
                reflections, launch timing, and Alongio Plus.
              </motion.p>
            </div>

            <div className="shrink-0 md:mt-1 lg:mt-14 lg:ml-6 xl:mt-[72px] xl:ml-10">
              <SoloMascot
                animateOnView
                entranceDelay={0.28}
                className="w-[78px] md:w-[114px] lg:w-[120px] xl:w-[130px]"
              />
            </div>
          </div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={smooth(0.22, 0.65)}
            className="mt-3 font-body text-[14px] leading-[20px] text-muted md:hidden"
          >
            Everything about privacy, solo mode, gentle AI reflections, launch
            timing, and Alongio Plus.
          </motion.p>
        </div>

        <div className="flex flex-col gap-2.5 md:gap-3 lg:gap-3.5">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openId === item.id;
            const isLast = index === FAQ_ITEMS.length - 1;
            const buttonId = `faq-trigger-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <motion.div
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={smooth(0.14 + index * 0.07, 0.68)}
                className={`transition-colors duration-200 ease-enter ${
                  isOpen
                    ? "rounded-[20px] bg-lavender md:rounded-[24px] lg:rounded-[28px]"
                    : `rounded-[14px] bg-transparent hover:bg-lavender/35 ${
                        isLast ? "" : "border-b border-ink/85 rounded-b-none"
                      }`
                }`}
              >
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className={`flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-4 text-left text-ink transition-[padding] duration-200 ease-enter md:min-h-[68px] lg:min-h-[76px] ${
                      isOpen
                        ? "px-[18px] pt-[18px] pb-3 md:px-6 md:pt-[22px] md:pb-3.5 lg:px-7 lg:pt-6 lg:pb-4"
                        : "px-1 py-3.5 md:px-2 md:py-5 lg:px-6 lg:py-6"
                    }`}
                  >
                    <span
                      className={`font-display font-bold text-ink ${
                        isOpen
                          ? "text-[16px] leading-[21px] md:text-[18.5px] md:leading-[24px] lg:text-[20px] lg:leading-[26px]"
                          : "text-[15px] leading-[20px] md:text-[17.5px] md:leading-[23px] lg:text-[19px] lg:leading-[25px]"
                      }`}
                    >
                      {item.question}
                    </span>

                    <span
                      aria-hidden="true"
                      className="relative flex size-6 shrink-0 items-center justify-center md:size-7"
                    >
                      <span className="h-[2.4px] w-3.5 rounded-full bg-ink md:w-4" />
                      <motion.span
                        animate={{
                          rotate: isOpen ? 90 : 0,
                          opacity: isOpen ? 0 : 1,
                          scaleY: isOpen ? 0.4 : 1,
                        }}
                        transition={
                          prefersReducedMotion ? { duration: 0 } : SPRING_ICON
                        }
                        className="absolute h-3.5 w-[2.4px] rounded-full bg-ink md:h-4"
                      />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1, height: "auto" }
                          : { opacity: 0, height: 0 }
                      }
                      animate={{ opacity: 1, height: "auto" }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, height: 0 }
                      }
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.28, ease: EASE_CALM }
                      }
                      className="overflow-hidden"
                    >
                      <p className="max-w-[742px] px-[18px] pb-[18px] font-body text-[13.5px] leading-[20px] text-ink md:px-6 md:pb-6 md:text-[15px] md:leading-[23px] lg:px-7 lg:pb-6 lg:text-[16px] lg:leading-[25px]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
