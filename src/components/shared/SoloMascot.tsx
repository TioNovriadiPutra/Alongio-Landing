import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

type SoloMascotProps = {
  className?: string;
  animateOnView?: boolean;
  entranceDelay?: number;
};

const HOVER_SPRING = {
  type: "spring" as const,
  stiffness: 280,
  damping: 18,
};

const ENTRY_HOP_SPRING = {
  type: "spring" as const,
  stiffness: 205,
  damping: 15,
  mass: 0.95,
};

const ENTRY_POP_SPRING = {
  type: "spring" as const,
  stiffness: 235,
  damping: 14,
};

const BODY_HOVER_VARIANTS = {
  rest: { y: 0, rotate: 0 },
  hover: { y: -4, rotate: -3, transition: HOVER_SPRING },
};

const SPARKLE_HOVER_VARIANTS = {
  rest: { rotate: 0, scale: 1 },
  hover: { rotate: 18, scale: 1.14, transition: HOVER_SPRING },
};

const FILL_BOX_CENTER = {
  transformBox: "fill-box" as const,
  transformOrigin: "center",
};

const SoloMascot = ({
  className = "w-[89px]",
  animateOnView = false,
  entranceDelay = 0.25,
}: SoloMascotProps) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const isInView = useInView(svgRef, { once: true, amount: "some" });
  const prefersReducedMotion = useReducedMotion();

  const shouldAnimate = animateOnView && !prefersReducedMotion;
  const isRevealed = !shouldAnimate || isInView;

  return (
    <motion.svg
      ref={svgRef}
      viewBox="0 0 89 92"
      fill="none"
      aria-hidden="true"
      initial="rest"
      animate="rest"
      whileHover={prefersReducedMotion ? undefined : "hover"}
      className={`h-auto overflow-visible select-none ${className}`}
    >
      <motion.g
        initial={shouldAnimate ? { opacity: 0, scale: 0, rotate: -90 } : false}
        animate={isRevealed ? { opacity: 1, scale: 1, rotate: 0 } : undefined}
        transition={
          shouldAnimate
            ? { ...ENTRY_POP_SPRING, delay: entranceDelay + 0.22 }
            : { duration: 0 }
        }
        style={FILL_BOX_CENTER}
      >
        <motion.path
          variants={SPARKLE_HOVER_VARIANTS}
          style={FILL_BOX_CENTER}
          d="M71.06 7.61 L73.6 15.23 L81.21 17.77 L73.6 20.3 L71.06 27.92 L68.52 20.3 L60.91 17.77 L68.52 15.23 L71.06 7.61 Z"
          fill="var(--color-yellow)"
          stroke="var(--color-ink)"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </motion.g>

      <motion.path
        initial={shouldAnimate ? { opacity: 0, scale: 0.4, x: 5, y: 5 } : false}
        animate={isRevealed ? { opacity: 1, scale: 1, x: 0, y: 0 } : undefined}
        transition={
          shouldAnimate
            ? { ...ENTRY_POP_SPRING, delay: entranceDelay + 0.28 }
            : { duration: 0 }
        }
        style={FILL_BOX_CENTER}
        d="M8.88 17.77 L17.77 22.84 M5.08 27.92 L15.23 29.82"
        stroke="var(--color-ink)"
        strokeWidth="2.22"
        strokeLinecap="round"
      />

      <motion.g
        initial={shouldAnimate ? { opacity: 0, y: 20, scale: 0.76, rotate: -8 } : false}
        animate={isRevealed ? { opacity: 1, y: 0, scale: 1, rotate: 0 } : undefined}
        transition={
          shouldAnimate
            ? { ...ENTRY_HOP_SPRING, delay: entranceDelay }
            : { duration: 0 }
        }
        style={FILL_BOX_CENTER}
      >
        <g stroke="var(--color-ink)" strokeWidth="3.5" strokeLinecap="round">
          <line x1="34.26" y1="72.33" x2="30.45" y2="87.56" />
          <line x1="54.57" y1="72.33" x2="58.37" y2="87.56" />
        </g>

        <motion.g variants={BODY_HOVER_VARIANTS} style={FILL_BOX_CENTER}>
          <circle
            cx="44.41"
            cy="46.95"
            r="27.92"
            fill="var(--color-pink)"
            stroke="var(--color-ink)"
            strokeWidth="2.22"
          />
          <circle cx="36.8" cy="43.14" r="2.86" fill="var(--color-ink)" />
          <circle cx="52.03" cy="43.14" r="2.86" fill="var(--color-ink)" />
          <path
            d="M38.07 52.03 C42.3 56.26 46.53 56.26 50.76 52.03"
            stroke="var(--color-ink)"
            strokeWidth="2.54"
            strokeLinecap="round"
          />
        </motion.g>
      </motion.g>
    </motion.svg>
  );
};

export default SoloMascot;
