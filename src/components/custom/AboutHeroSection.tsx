import { motion, useReducedMotion } from "motion/react";
import founderPortrait from "../../assets/images/founder-tio.webp";
import { ABOUT_HERO_CONTENT, FOUNDER_SOCIAL_CONFIG } from "../../interfaces";
import { Button, PairedMascots } from "../shared";

const EASE_CALM: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Soft, unhurried playful springs aligned with Alongio's HeroSection benchmark.
const SPRING_BOUNCY = {
  type: "spring" as const,
  stiffness: 210,
  damping: 16,
  mass: 0.95,
};

const SPRING_PILL = {
  type: "spring" as const,
  stiffness: 230,
  damping: 16,
  mass: 0.85,
};

const SPRING_PORTRAIT = {
  type: "spring" as const,
  stiffness: 155,
  damping: 18,
  mass: 1.05,
};

const SPRING_HOVER = {
  type: "spring" as const,
  stiffness: 300,
  damping: 19,
};

const AboutHeroSection = () => {
  const prefersReducedMotion = useReducedMotion();

  const smooth = (delay: number, duration = 0.72) =>
    prefersReducedMotion
      ? { duration: 0 }
      : { duration, delay, ease: EASE_CALM };

  const bouncy = (delay: number) =>
    prefersReducedMotion ? { duration: 0 } : { ...SPRING_BOUNCY, delay };

  return (
    <section
      aria-labelledby="about-hero-heading"
      className="relative mx-auto w-full max-w-[1296px] pt-5 pb-6 md:pt-9 md:pb-4 lg:pt-[70px] lg:pb-2"
    >
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between lg:gap-8 xl:gap-[56px]">
        <div className="w-full lg:min-w-0 lg:flex-1 lg:pt-1.5 xl:max-w-[650px]">
          <motion.div
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: -10, scale: 0.88 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={bouncy(0.08)}
            className="inline-flex min-h-[32px] max-w-full items-center rounded-pill bg-lavender px-3.5 font-body text-[10.5px] font-bold leading-none tracking-[0.04em] text-ink sm:min-h-[36px] sm:px-[18px] sm:text-[12px] sm:tracking-[0.06em] lg:min-h-[38px] lg:tracking-[0.067em]"
          >
            <motion.span
              aria-hidden="true"
              initial={
                prefersReducedMotion ? false : { rotate: -90, scale: 0.4 }
              }
              animate={{ rotate: 0, scale: 1 }}
              transition={bouncy(0.2)}
              className="mr-2 inline-block shrink-0"
            >
              ✦
            </motion.span>
            <span className="truncate">{ABOUT_HERO_CONTENT.eyebrow}</span>
          </motion.div>

          <h1
            id="about-hero-heading"
            className="mt-3 font-display text-[clamp(1.75rem,8.2vw,2rem)] font-bold leading-[1.19] tracking-[-0.031em] text-ink md:mt-4 md:text-[44px] md:leading-[50px] md:tracking-[-0.03em] lg:mt-5 lg:text-[40px] lg:leading-[46px] xl:text-[52px] xl:leading-[58px] xl:tracking-[-0.034em]"
          >
            {ABOUT_HERO_CONTENT.headlineLines.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-1.5 -mb-1.5">
                <motion.span
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, y: "105%", rotate: 1.5 }
                  }
                  animate={{ opacity: 1, y: "0%", rotate: 0 }}
                  transition={smooth(0.14 + index * 0.11, 0.78)}
                  className="block origin-left"
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={smooth(0.42, 0.75)}
            className="mt-3.5 max-w-[640px] font-body text-[15px] leading-[23px] text-muted md:mt-[18px] md:text-[17px] md:leading-[26px] lg:mt-5 lg:max-w-[584px] lg:text-[18.5px] lg:leading-[29px]"
          >
            {ABOUT_HERO_CONTENT.lead}
          </motion.p>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-[18px] md:mt-[26px] lg:mt-9 lg:gap-4 xl:mt-10 xl:gap-5">
            <motion.div
              initial={
                prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.92 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={bouncy(0.5)}
              className="w-full sm:w-auto"
            >
              <Button
                href={FOUNDER_SOCIAL_CONFIG.linkedinUrl}
                external
                rel="noopener noreferrer me"
                showArrow
                persistentPlate
                plateClassName="bg-indigo"
                wrapperClassName="w-full sm:w-auto"
                ariaLabel="Connect with Tio Novriadi Putra on LinkedIn (opens in a new tab)"
                className="h-[50px] px-6 text-[14.5px] md:h-[54px] md:px-7 md:text-[15px] lg:h-[56px] lg:px-7 lg:text-[15.5px]"
              >
                {ABOUT_HERO_CONTENT.linkedinCtaLabel}
              </Button>
            </motion.div>

            <motion.div
              initial={
                prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.92 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={bouncy(0.6)}
              className="w-full sm:w-auto"
            >
              <Button
                href={FOUNDER_SOCIAL_CONFIG.instagramUrl}
                external
                rel="noopener noreferrer me"
                variant="pink"
                showArrow
                wrapperClassName="w-full sm:w-auto"
                ariaLabel={`Follow ${FOUNDER_SOCIAL_CONFIG.instagramHandle} on Instagram (opens in a new tab)`}
                className="h-[50px] px-6 text-[14.5px] md:h-[54px] md:px-7 md:text-[15px] lg:h-[56px] lg:px-7 lg:text-[15.5px]"
              >
                {ABOUT_HERO_CONTENT.instagramCtaLabel}
              </Button>
            </motion.div>
          </div>

          <ul
            aria-label="Founder roles and focus"
            className="mt-[18px] flex flex-wrap gap-2 md:mt-6 md:gap-2.5 lg:mt-9"
          >
            {ABOUT_HERO_CONTENT.metaTags.map((tag, index) => (
              <motion.li
                key={tag}
                initial={
                  prefersReducedMotion
                    ? false
                    : {
                        opacity: 0,
                        y: 16,
                        scale: 0.84,
                        rotate: index % 2 === 0 ? -3.5 : 3.5,
                      }
                }
                animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { ...SPRING_PILL, delay: 0.66 + index * 0.085 }
                }
                className="inline-flex h-[32px] items-center justify-center rounded-pill bg-cream-warm px-4 font-body text-[12px] font-bold leading-none whitespace-nowrap text-ink md:h-[36px] md:px-[18px] md:text-[13px]"
              >
                {tag}
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto mt-[74px] w-full max-w-[390px] md:mt-8 md:max-w-[704px] lg:mx-0 lg:mt-0 lg:w-[410px] lg:max-w-none lg:shrink-0 xl:w-[576px]">
          <motion.div
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: 36, scale: 0.93 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={smooth(0.18, 0.88)}
            aria-hidden="true"
            className="relative h-[478px] w-full overflow-hidden rounded-t-[180px] rounded-b-[36px] bg-indigo md:h-[560px] md:rounded-t-[260px] md:rounded-b-[44px] lg:h-[516px] lg:rounded-b-[48px] xl:h-[612px]"
          >
            <div className="md:hidden">
              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : { scale: 0.5, x: 20, y: -20, opacity: 0 }
                }
                animate={{ scale: 1, x: 0, y: 0, opacity: 1 }}
                transition={bouncy(0.4)}
                className="absolute -top-[50px] left-[56%] size-[200px] rounded-full bg-yellow"
              />
              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : { scale: 0.55, x: -20, y: 20, opacity: 0 }
                }
                animate={{ scale: 1, x: 0, y: 0, opacity: 1 }}
                transition={bouncy(0.5)}
                className="absolute top-[320px] -left-[50px] size-[180px] rounded-full bg-pink"
              />
            </div>

            <div className="hidden md:block lg:hidden">
              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : { scale: 0.5, x: 24, y: -24, opacity: 0 }
                }
                animate={{ scale: 1, x: 0, y: 0, opacity: 1 }}
                transition={bouncy(0.42)}
                className="absolute -top-[30px] left-[450px] size-[270px] rounded-full bg-yellow"
              />
              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : { scale: 0.55, x: -24, y: 24, opacity: 0 }
                }
                animate={{ scale: 1, x: 0, y: 0, opacity: 1 }}
                transition={bouncy(0.48)}
                className="absolute top-[380px] -left-[70px] size-[260px] rounded-full bg-pink"
              />
              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : { scale: 0.55, x: 24, y: 24, opacity: 0 }
                }
                animate={{ scale: 1, x: 0, y: 0, opacity: 1 }}
                transition={bouncy(0.54)}
                className="absolute top-[400px] left-[470px] h-[220px] w-[250px] rounded-full bg-cream/92"
              />
            </div>

            <div className="hidden lg:block">
              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : { scale: 0.55, x: 28, y: -28, opacity: 0 }
                }
                animate={{ scale: 1, x: 0, y: 0, opacity: 1 }}
                transition={bouncy(0.42)}
                className="absolute -top-[80px] left-[270px] size-[260px] rounded-full bg-yellow xl:left-[350px] xl:size-[300px]"
              />
              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : { scale: 0.65, x: -24, y: 24, opacity: 0 }
                }
                animate={{ scale: 1, x: 0, y: 0, opacity: 1 }}
                transition={bouncy(0.5)}
                className="absolute top-[375px] -left-[70px] size-[220px] rounded-full bg-pink/85 xl:top-[430px] xl:size-[260px]"
              />
              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : { scale: 0.6, x: 24, y: 24, opacity: 0 }
                }
                animate={{ scale: 1, x: 0, y: 0, opacity: 1 }}
                transition={bouncy(0.56)}
                className="absolute top-[390px] left-[290px] h-[190px] w-[220px] rounded-full bg-cream/90 xl:top-[440px] xl:left-[360px] xl:h-[220px] xl:w-[250px]"
              />
            </div>
          </motion.div>

          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 40, scale: 0.92, rotate: -1.8 }
            }
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { ...SPRING_PORTRAIT, delay: 0.28 }
            }
            className="absolute top-[40px] left-1/2 z-10 -translate-x-1/2 md:top-[36px] lg:top-[38px] xl:top-[42px]"
          >
            <div className="h-[316px] w-[254px] overflow-hidden rounded-[32px] border-2 border-ink bg-cream md:h-[386px] md:w-[316px] md:rounded-[36px] lg:h-[346px] lg:w-[278px] lg:rounded-[40px] xl:h-[444px] xl:w-[356px]">
              <img
                src={founderPortrait}
                alt={ABOUT_HERO_CONTENT.portraitAlt}
                width={712}
                height={888}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </motion.div>

          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, x: -22, y: 18, scale: 0.82, rotate: 7 }
            }
            animate={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
            transition={bouncy(0.68)}
            className="absolute bottom-[22px] left-1/2 z-20 w-[calc(100%-36px)] max-w-[322px] -translate-x-1/2 md:bottom-[22px] md:w-[360px] md:max-w-none lg:bottom-[44px] lg:-left-4 lg:w-[300px] lg:translate-x-0 xl:bottom-[68px] xl:-left-[50px] xl:w-[344px]"
          >
            <motion.div
              initial={{ rotate: 1.5 }}
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : { y: -4, rotate: 0, scale: 1.02 }
              }
              transition={SPRING_HOVER}
              className="rounded-[20px] bg-yellow px-5 py-4 md:rounded-[24px] md:px-6 md:py-[18px] lg:py-5"
            >
              <p className="font-display text-[19px] font-bold leading-tight text-ink md:text-[22px]">
                {ABOUT_HERO_CONTENT.founderName}
              </p>
              <p className="mt-1 font-body text-[12px] font-medium leading-[18px] text-ink md:mt-1.5 md:text-[13.5px] md:leading-[19px]">
                {ABOUT_HERO_CONTENT.founderRole}
              </p>
            </motion.div>
          </motion.div>

          <div className="absolute -top-[56px] left-1/2 z-20 -translate-x-1/2 md:top-[276px] md:right-7 md:left-auto md:translate-x-0 lg:top-[336px] lg:-right-4 xl:top-[399px] xl:-right-4">
            <PairedMascots
              animateEntrance
              entranceDelay={0.5}
              className="w-[108px] md:w-[144px] lg:w-[136px] xl:w-[168px]"
            />
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="mt-4 flex justify-center md:mt-5 lg:mt-7">
        <svg
          viewBox="0 0 150 60"
          fill="none"
          className="h-auto w-[150px] md:hidden"
        >
          <defs>
            <mask id="about-hero-ribbon-mobile">
              <motion.path
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.9, delay: 0.95, ease: EASE_CALM }
                }
                d="M75 4 C46 23 104 35 75 55"
                stroke="white"
                strokeWidth="8"
                strokeLinecap="round"
              />
            </mask>
          </defs>
          <path
            d="M75 4 C46 23 104 35 75 55"
            stroke="var(--color-ink)"
            strokeOpacity="0.22"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeDasharray="5 5"
            mask="url(#about-hero-ribbon-mobile)"
          />
          <motion.circle
            initial={prefersReducedMotion ? false : { scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={bouncy(1.3)}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            cx="75"
            cy="29.5"
            r="3.2"
            fill="var(--color-green)"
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
            <mask id="about-hero-ribbon-desktop">
              <motion.path
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.95, delay: 1.0, ease: EASE_CALM }
                }
                d="M448 9.6 C384 84 112 44 32 118.4"
                stroke="white"
                strokeWidth="8"
                strokeLinecap="round"
              />
            </mask>
          </defs>
          <path
            d="M448 9.6 C384 84 112 44 32 118.4"
            stroke="var(--color-ink)"
            strokeOpacity="0.22"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeDasharray="7.2 7.2"
            mask="url(#about-hero-ribbon-desktop)"
          />
          <motion.circle
            initial={prefersReducedMotion ? false : { scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={bouncy(1.38)}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            cx="240"
            cy="64"
            r="5.6"
            fill="var(--color-yellow)"
            stroke="var(--color-ink)"
            strokeWidth="1.6"
          />
        </svg>
      </div>
    </section>
  );
};

export default AboutHeroSection;
