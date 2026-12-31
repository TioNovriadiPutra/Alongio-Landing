import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { animate, motion, useReducedMotion } from "motion/react";
import { Link, useLocation } from "react-router";
import { HOME_NAV_LINKS, SITE_LAUNCH_CONFIG } from "../../interfaces";
import { motionTokens } from "../../styles/motion";
import { showToast } from "../../utils";
import Button from "./Button";

const SCROLL_CONDENSE_THRESHOLD = 80;
const PILL_HORIZONTAL_PADDING = 56;

// Zero-distortion unfold: real rounded pill expands width around stationary full-width inner row while logo glides left.
const EASE_SCALE: [number, number, number, number] = [0.32, 0.1, 0.2, 1];
const EASE_GLIDE: [number, number, number, number] = [0.25, 0.1, 0.15, 1];

const NAV_PILL_SPRING = {
  type: "spring" as const,
  stiffness: 380,
  damping: 32,
  mass: 0.8,
};

const DOT_HOP_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 18,
};

const WORDMARK_DOT_VARIANTS = {
  rest: { y: 0, scale: 1 },
  hover: { y: -3, scale: 1.18, transition: DOT_HOP_SPRING },
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredNavId, setHoveredNavId] = useState<string | null>(null);

  const navRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLUListElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  const isHome = location.pathname === "/";
  const isExternalCta = SITE_LAUNCH_CONFIG.googlePlayUrl !== null;
  const ctaHref = SITE_LAUNCH_CONFIG.googlePlayUrl ?? undefined;
  const handlePreLaunchCta = () => {
    showToast(SITE_LAUNCH_CONFIG.preLaunchToastMessage);
  };
  const activeRouteNavId =
    HOME_NAV_LINKS.find((item) => item.isRoute && location.pathname === item.href)?.id ?? null;
  const highlightedNavId = hoveredNavId ?? activeRouteNavId;

  const handleWordmarkClick = () => {
    if (isHome) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useLayoutEffect(() => {
    if (prefersReducedMotion) return;

    const nav = navRef.current;
    const inner = innerRef.current;
    const wordmark = wordmarkRef.current;
    const links = linksRef.current;
    const actions = actionsRef.current;
    if (!nav || !inner || !wordmark || !actions) return;

    let cancelled = false;
    const navRect = nav.getBoundingClientRect();
    const logoRect = wordmark.getBoundingClientRect();
    const logoLeft = logoRect.left - navRect.left;
    const centerOffsetX = (navRect.width - logoRect.width) / 2 - logoLeft;
    const closedWidth = Math.min(navRect.width, logoRect.width + PILL_HORIZONTAL_PADDING);

    // Pin inner row to full width while outer pill smoothly widens with native border-radius.
    inner.style.width = `${navRect.width}px`;
    nav.style.width = `${closedWidth}px`;
    nav.style.opacity = "0";
    nav.style.overflow = "hidden";
    wordmark.style.transform = `translateX(${centerOffsetX}px)`;
    if (links) links.style.opacity = "0";
    actions.style.opacity = "0";

    const scaleControl = animate(
      nav,
      { opacity: [0, 1], scale: [0.55, 1] },
      {
        opacity: { duration: 0.55, ease: EASE_SCALE },
        scale: { duration: 0.78, ease: EASE_SCALE },
      },
    );

    const widthControl = animate(
      nav,
      { width: [closedWidth, navRect.width] },
      { duration: 1.15, delay: 0.52, ease: EASE_GLIDE },
    );

    const wordmarkControl = animate(
      wordmark,
      { x: [centerOffsetX, 0] },
      { duration: 1.15, delay: 0.52, ease: EASE_GLIDE },
    );

    const linksControl = links
      ? animate(links, { opacity: [0, 1] }, { duration: 0.45, delay: 0.78, ease: EASE_GLIDE })
      : null;

    const actionsControl = animate(
      actions,
      { opacity: [0, 1] },
      { duration: 0.45, delay: 0.9, ease: EASE_GLIDE },
    );

    void widthControl.then(() => {
      if (!cancelled) {
        nav.style.width = "";
        nav.style.overflow = "";
        inner.style.width = "";
      }
    });

    return () => {
      cancelled = true;
      scaleControl.stop();
      widthControl.stop();
      wordmarkControl.stop();
      linksControl?.stop();
      actionsControl.stop();
      nav.style.width = "";
      nav.style.overflow = "";
      nav.style.opacity = "";
      nav.style.transform = "";
      inner.style.width = "";
      wordmark.style.transform = "";
      if (links) links.style.opacity = "";
      actions.style.opacity = "";
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > SCROLL_CONDENSE_THRESHOLD);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`pointer-events-none sticky top-0 z-50 w-full px-3 transition-[padding] duration-200 ease-enter min-[375px]:px-4 md:px-8 lg:px-[72px] ${
        isScrolled ? "pt-3 md:pt-3.5 lg:pt-4" : "pt-4 md:pt-5 lg:pt-6"
      }`}
    >
      <a
        href="#main-content"
        className="pointer-events-auto sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-pill focus:bg-ink focus:px-4 focus:py-2.5 focus:font-body focus:text-sm focus:font-bold focus:text-cream"
      >
        Skip to main content
      </a>

      <nav
        ref={navRef}
        aria-label="Main navigation"
        className={`pointer-events-auto mx-auto flex w-full max-w-[1296px] justify-center rounded-pill border bg-cream-warm transition-[height,border-color] duration-200 ease-enter 2xl:max-w-[1440px] ${
          isScrolled
            ? "h-[52px] border-ink/15 md:h-[56px] lg:h-[60px]"
            : "h-[56px] border-transparent md:h-[62px] lg:h-[68px]"
        }`}
      >
        <div
          ref={innerRef}
          className="flex h-full w-full shrink-0 items-center justify-between gap-2 pl-4 pr-2 min-[375px]:pl-[18px] md:gap-4 md:pl-6 md:pr-2.5 lg:gap-6 lg:pl-7 lg:pr-2.5 2xl:pl-9"
        >
        <div ref={wordmarkRef} className="shrink-0">
          <Link
            to="/"
            onClick={handleWordmarkClick}
            aria-label="Alongio — Home"
            className="inline-flex min-h-[44px] items-center font-display text-[20px] font-bold leading-none tracking-[-0.038em] text-ink min-[375px]:text-[23px] md:text-[24px] lg:text-[28px]"
          >
            <motion.span
              initial="rest"
              animate="rest"
              whileHover="hover"
              className="inline-flex items-baseline"
            >
              alongio
              <motion.span
                aria-hidden="true"
                variants={WORDMARK_DOT_VARIANTS}
                className="ml-[2px] inline-block size-[6.5px] rounded-full bg-indigo md:size-[7.5px] lg:size-[8.5px]"
              />
            </motion.span>
          </Link>
        </div>

        <ul
          ref={linksRef}
          onMouseLeave={() => setHoveredNavId(null)}
          className="hidden items-center justify-center md:flex md:gap-1 lg:gap-2 xl:gap-1.5"
        >
          {HOME_NAV_LINKS.map((item) => {
            const isActiveRoute = Boolean(item.isRoute && location.pathname === item.href);
            const isHighlighted = highlightedNavId === item.id;
            const linkClass = `relative inline-flex min-h-[44px] items-center rounded-pill px-2.5 font-body text-[13.5px] font-medium leading-none whitespace-nowrap text-ink lg:px-3.5 lg:text-[14.5px] xl:text-[15px] ${
              isActiveRoute ? "font-bold" : ""
            }`;
            const labelContent = (
              <>
                {isHighlighted && (
                  <motion.span
                    layoutId="nav-hover-pill"
                    aria-hidden="true"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={NAV_PILL_SPRING}
                    style={{ borderRadius: 999 }}
                    className="pointer-events-none absolute inset-0 bg-cream"
                  />
                )}
                <span className="relative z-10 xl:hidden">{item.compactLabel}</span>
                <span className="relative z-10 hidden xl:inline">{item.label}</span>
              </>
            );

            return (
              <li
                key={item.id}
                onMouseEnter={() => setHoveredNavId(item.id)}
                onFocus={() => setHoveredNavId(item.id)}
                onBlur={() => setHoveredNavId(null)}
              >
                {item.isRoute || !isHome ? (
                  <Link
                    to={item.isRoute ? item.href : `/${item.href}`}
                    aria-current={isActiveRoute ? "page" : undefined}
                    className={linkClass}
                  >
                    {labelContent}
                  </Link>
                ) : (
                  <a href={item.href} className={linkClass}>
                    {labelContent}
                  </a>
                )}
              </li>
            );
          })}
        </ul>

        <div ref={actionsRef} className="flex shrink-0 items-center gap-1.5 min-[375px]:gap-2">
          <motion.div
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: motionTokens.duration.release, ease: motionTokens.easing.enter }}
            className="md:hidden"
          >
            <Link
              to={!isHome ? "/" : "/about"}
              className={`inline-flex items-center justify-center rounded-pill bg-cream px-2.5 font-body text-[12.5px] font-bold leading-none text-ink transition-colors duration-200 ease-enter hover:bg-yellow min-[375px]:px-3.5 ${
                isScrolled ? "h-[40px]" : "h-[44px]"
              }`}
            >
              {!isHome ? "← Home" : "About"}
            </Link>
          </motion.div>

          <Button
            href={ctaHref}
            external={isExternalCta}
            onClick={isExternalCta ? undefined : handlePreLaunchCta}
            showArrow
            ariaLabel={
              isExternalCta
                ? "Get Alongio on Google Play"
                : "Coming soon on Google Play"
            }
            className={`transition-[height] duration-200 ease-enter ${
              isScrolled
                ? "h-[40px] px-3 text-[12px] min-[375px]:px-3.5 min-[375px]:text-[12.5px] md:h-[42px] md:px-4 md:text-[13px] lg:h-[44px] lg:px-5 lg:text-[14px]"
                : "h-[44px] px-3 text-[12px] min-[375px]:px-3.5 min-[375px]:text-[12.5px] md:h-[44px] md:px-4 md:text-[13px] lg:h-[48px] lg:px-[22px] lg:text-[14px]"
            }`}
          >
            <span className="xl:hidden">{SITE_LAUNCH_CONFIG.navCtaLabelCompact}</span>
            <span className="hidden xl:inline">{SITE_LAUNCH_CONFIG.navCtaLabelDesktop}</span>
          </Button>
        </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
