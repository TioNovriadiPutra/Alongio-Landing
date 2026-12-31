import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

type PairedMascotsProps = {
  className?: string;
  animateEntrance?: boolean;
  animateOnView?: boolean;
  entranceDelay?: number;
  variant?: "light" | "dark";
};

const HOVER_SPRING = {
  type: "spring" as const,
  stiffness: 280,
  damping: 18,
};

const ENTRY_HOP_SPRING = {
  type: "spring" as const,
  stiffness: 210,
  damping: 15,
  mass: 0.95,
};

const ENTRY_POP_SPRING = {
  type: "spring" as const,
  stiffness: 240,
  damping: 14,
};

const HEART_HOVER_VARIANTS = {
  rest: { y: 0, scale: 1 },
  hover: { y: -5, scale: 1.12, transition: HOVER_SPRING },
};

const SPARKLE_HOVER_VARIANTS = {
  rest: { rotate: 0, scale: 1 },
  hover: { rotate: 18, scale: 1.12, transition: HOVER_SPRING },
};

const MASCOT_LEFT_HOVER_VARIANTS = {
  rest: { y: 0, rotate: 0 },
  hover: { y: -4, rotate: -3, transition: HOVER_SPRING },
};

const MASCOT_RIGHT_HOVER_VARIANTS = {
  rest: { y: 0, rotate: 0 },
  hover: { y: -5, rotate: 3, transition: HOVER_SPRING },
};

const FILL_BOX_CENTER = {
  transformBox: "fill-box" as const,
  transformOrigin: "center",
};

const PairedMascots = ({
  className = "w-[188px]",
  animateEntrance = false,
  animateOnView = false,
  entranceDelay = 0.45,
  variant = "light",
}: PairedMascotsProps) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const isInView = useInView(svgRef, { once: true, amount: "some" });
  const prefersReducedMotion = useReducedMotion();

  const shouldAnimate = (animateEntrance || animateOnView) && !prefersReducedMotion;
  const isRevealed = !animateOnView || isInView;
  const outlineStroke =
    variant === "dark" ? "var(--color-cream)" : "var(--color-ink)";
  const sparkleFill =
    variant === "dark" ? "var(--color-yellow)" : "var(--color-cream)";

  return (
    <motion.svg
      ref={svgRef}
      viewBox="0 0 188 150"
      fill="none"
      aria-hidden="true"
      initial="rest"
      animate="rest"
      whileHover={prefersReducedMotion ? undefined : "hover"}
      className={`h-auto overflow-visible select-none ${className}`}
    >
      <motion.g
        initial={shouldAnimate ? { opacity: 0, y: 14, scale: 0 } : false}
        animate={isRevealed ? { opacity: 1, y: 0, scale: 1 } : undefined}
        transition={
          shouldAnimate
            ? { ...ENTRY_POP_SPRING, delay: entranceDelay + 0.3 }
            : { duration: 0 }
        }
        style={FILL_BOX_CENTER}
      >
        <motion.path
          variants={HEART_HOVER_VARIANTS}
          style={FILL_BOX_CENTER}
          d="M92.29 35.89 C92.29 35.89 73.49 23.07 73.49 11.11 C73.49 4.27 79.47 0 86.31 0 C90.58 0 94 2.56 95.71 5.98 C97.42 2.56 100.84 0 105.11 0 C111.95 0 117.93 4.27 117.93 11.11 C117.93 23.07 99.13 35.89 99.13 35.89 C96.56 37.6 94.85 37.6 92.29 35.89 Z"
          fill="var(--color-pink)"
        />
      </motion.g>

      <motion.path
        initial={shouldAnimate ? { opacity: 0, scale: 0.4, x: 6, y: 6 } : false}
        animate={isRevealed ? { opacity: 1, scale: 1, x: 0, y: 0 } : undefined}
        transition={
          shouldAnimate
            ? { ...ENTRY_POP_SPRING, delay: entranceDelay + 0.38 }
            : { duration: 0 }
        }
        style={FILL_BOX_CENTER}
        d="M22.22 25.64 L35.89 34.18 M15.38 41.02 L30.76 44.44 M30.76 13.67 L41.02 25.64"
        stroke={outlineStroke}
        strokeWidth="3.4"
        strokeLinecap="round"
      />

      <motion.g
        initial={shouldAnimate ? { opacity: 0, scale: 0, rotate: -90 } : false}
        animate={isRevealed ? { opacity: 1, scale: 1, rotate: 0 } : undefined}
        transition={
          shouldAnimate
            ? { ...ENTRY_POP_SPRING, delay: entranceDelay + 0.44 }
            : { duration: 0 }
        }
        style={FILL_BOX_CENTER}
      >
        <motion.path
          variants={SPARKLE_HOVER_VARIANTS}
          style={FILL_BOX_CENTER}
          d="M164.07 18.8 L167.49 29.05 L177.75 32.47 L167.49 35.89 L164.07 46.15 L160.65 35.89 L150.4 32.47 L160.65 29.05 L164.07 18.8 Z"
          fill={sparkleFill}
          stroke={outlineStroke}
          strokeWidth="2.15"
          strokeLinejoin="round"
        />
      </motion.g>

      <motion.g
        initial={shouldAnimate ? { opacity: 0, y: 26, scale: 0.72, rotate: -10 } : false}
        animate={isRevealed ? { opacity: 1, y: 0, scale: 1, rotate: 0 } : undefined}
        transition={
          shouldAnimate
            ? { ...ENTRY_HOP_SPRING, delay: entranceDelay }
            : { duration: 0 }
        }
        style={FILL_BOX_CENTER}
      >
        <g stroke={outlineStroke} strokeWidth="5.1" strokeLinecap="round">
          <line x1="47.85" y1="121.35" x2="41.02" y2="143.56" />
          <line x1="75.2" y1="123.05" x2="80.33" y2="143.56" />
        </g>
        <motion.g variants={MASCOT_LEFT_HOVER_VARIANTS} style={FILL_BOX_CENTER}>
          <circle
            cx="63.24"
            cy="87.16"
            r="39.31"
            fill="var(--color-pink)"
            stroke={outlineStroke}
            strokeWidth="3"
          />
          <circle cx="53.84" cy="81.18" r="3.85" fill="var(--color-ink)" />
          <circle cx="72.64" cy="83.75" r="3.85" fill="var(--color-ink)" />
          <path
            d="M55.55 94 C60.1 99.7 65.23 100.27 70.93 95.71"
            stroke="var(--color-ink)"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
        </motion.g>
      </motion.g>

      <motion.g
        initial={shouldAnimate ? { opacity: 0, y: 28, scale: 0.72, rotate: 10 } : false}
        animate={isRevealed ? { opacity: 1, y: 0, scale: 1, rotate: 0 } : undefined}
        transition={
          shouldAnimate
            ? { ...ENTRY_HOP_SPRING, delay: entranceDelay + 0.12 }
            : { duration: 0 }
        }
        style={FILL_BOX_CENTER}
      >
        <g stroke={outlineStroke} strokeWidth="5.1" strokeLinecap="round">
          <line x1="117.93" y1="124.76" x2="112.8" y2="143.56" />
          <line x1="145.27" y1="123.05" x2="152.11" y2="143.56" />
        </g>
        <motion.g variants={MASCOT_RIGHT_HOVER_VARIANTS} style={FILL_BOX_CENTER}>
          <g transform="translate(89.35 51.75)">
            <rect
              x="0"
              y="0"
              width="71.78"
              height="71.78"
              rx="18.8"
              transform="translate(9.99 0) rotate(8)"
              fill="var(--color-yellow)"
              stroke={outlineStroke}
              strokeWidth="3"
            />
            <circle cx="31.22" cy="33.19" r="3.85" fill="var(--color-ink)" />
            <circle cx="51.53" cy="36.05" r="3.85" fill="var(--color-ink)" />
            <path
              d="M32.21 44.54 C36.49 50.9 41.57 51.61 47.44 46.68"
              stroke="var(--color-ink)"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
          </g>
        </motion.g>
      </motion.g>
    </motion.svg>
  );
};

export default PairedMascots;
