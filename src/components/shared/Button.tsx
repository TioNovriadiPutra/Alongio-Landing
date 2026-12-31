import type { ReactNode } from "react";
import { motion } from "motion/react";
import { Link } from "react-router";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  to?: string;
  external?: boolean;
  rel?: string;
  showArrow?: boolean;
  arrowSymbol?: "↗" | "↓";
  variant?: "primary" | "secondary" | "accent" | "pink" | "cream" | "dark-outline";
  persistentPlate?: boolean;
  plateClassName?: string;
  wrapperClassName?: string;
  className?: string;
  ariaLabel?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
};

// Deliberate, silky lift so the warm yellow under-plate visibly reveals on hover.
const EASE_LIFT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const TOP_PLATE_VARIANTS = {
  rest: {
    x: 0,
    y: 0,
    transition: { duration: 0.32, ease: EASE_LIFT },
  },
  hover: {
    x: -2.5,
    y: -2.5,
    transition: { duration: 0.34, ease: EASE_LIFT },
  },
  tap: {
    x: 1,
    y: 1,
    transition: { duration: 0.12, ease: EASE_LIFT },
  },
};

const UNDER_PLATE_VARIANTS = {
  rest: {
    x: 0,
    y: 0,
    scale: 0.96,
    opacity: 0,
    transition: { duration: 0.3, ease: EASE_LIFT },
  },
  hover: {
    x: 3,
    y: 3,
    scale: 1,
    opacity: 1,
    transition: { duration: 0.34, ease: EASE_LIFT },
  },
  tap: {
    x: 1,
    y: 1,
    scale: 0.99,
    opacity: 1,
    transition: { duration: 0.12, ease: EASE_LIFT },
  },
};

const PERSISTENT_PLATE_VARIANTS = {
  rest: {
    x: 4,
    y: 5,
    scale: 1,
    opacity: 1,
    transition: { duration: 0.3, ease: EASE_LIFT },
  },
  hover: {
    x: 5.5,
    y: 6.5,
    scale: 1,
    opacity: 1,
    transition: { duration: 0.34, ease: EASE_LIFT },
  },
  tap: {
    x: 2,
    y: 2,
    scale: 0.99,
    opacity: 1,
    transition: { duration: 0.12, ease: EASE_LIFT },
  },
};

const ARROW_DIAGONAL_VARIANTS = {
  rest: {
    x: 0,
    y: 0,
    transition: { duration: 0.32, ease: EASE_LIFT },
  },
  hover: {
    x: 3,
    y: -2.5,
    transition: { duration: 0.34, ease: EASE_LIFT },
  },
  tap: {
    x: 1,
    y: -1,
    transition: { duration: 0.12, ease: EASE_LIFT },
  },
};

const ARROW_DOWN_VARIANTS = {
  rest: {
    y: 0,
    transition: { duration: 0.32, ease: EASE_LIFT },
  },
  hover: {
    y: 3,
    transition: { duration: 0.34, ease: EASE_LIFT },
  },
  tap: {
    y: 1,
    transition: { duration: 0.12, ease: EASE_LIFT },
  },
};

const Button = ({
  children,
  href,
  to,
  external = false,
  rel,
  showArrow = false,
  arrowSymbol = "↗",
  variant = "primary",
  persistentPlate = false,
  plateClassName,
  wrapperClassName = "",
  className = "h-12 px-6 text-button",
  ariaLabel,
  onClick,
  type = "button",
}: ButtonProps) => {
  const isSecondary = variant === "secondary";
  const isAccent = variant === "accent";
  const isPink = variant === "pink";
  const isCream = variant === "cream";
  const isDarkOutline = variant === "dark-outline";
  const surfaceClass = isSecondary
    ? "border-[1.5px] border-ink bg-cream-warm text-ink"
    : isDarkOutline
      ? "border-[1.5px] border-cream bg-ink text-cream"
      : isAccent
        ? "bg-yellow text-ink"
        : isPink
          ? "bg-pink text-ink"
          : isCream
            ? "bg-cream text-ink"
            : "bg-ink text-cream";
  const underPlateClass =
    plateClassName ??
    (isAccent ? "bg-cream" : isPink || isCream ? "bg-ink" : "bg-yellow");
  const arrowVariants =
    arrowSymbol === "↓" ? ARROW_DOWN_VARIANTS : ARROW_DIAGONAL_VARIANTS;

  const plateContent = (
    <>
      {!isSecondary && !isDarkOutline && (
        <motion.span
          aria-hidden="true"
          variants={persistentPlate ? PERSISTENT_PLATE_VARIANTS : UNDER_PLATE_VARIANTS}
          className={`pointer-events-none absolute inset-[1px] rounded-pill ${underPlateClass}`}
        />
      )}
      <motion.span
        variants={TOP_PLATE_VARIANTS}
        className={`relative z-10 inline-flex w-full items-center justify-center gap-1.5 rounded-pill font-body font-bold leading-none whitespace-nowrap ${surfaceClass} ${className}`}
      >
        {children}
        {showArrow && (
          <motion.span aria-hidden="true" variants={arrowVariants} className="inline-block">
            {arrowSymbol}
          </motion.span>
        )}
      </motion.span>
    </>
  );

  if (to) {
    return (
      <Link
        to={to}
        onClick={onClick}
        aria-label={ariaLabel}
        className={`relative inline-flex rounded-pill ${wrapperClassName}`}
      >
        <motion.span
          initial="rest"
          animate="rest"
          whileHover="hover"
          whileTap="tap"
          className="relative inline-flex w-full"
        >
          {plateContent}
        </motion.span>
      </Link>
    );
  }

  if (href) {
    return (
      <motion.a
        href={href}
        onClick={onClick}
        target={external ? "_blank" : undefined}
        rel={rel ?? (external ? "noopener noreferrer" : undefined)}
        aria-label={ariaLabel}
        initial="rest"
        animate="rest"
        whileHover="hover"
        whileTap="tap"
        className={`relative inline-flex rounded-pill ${wrapperClassName}`}
      >
        {plateContent}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      initial="rest"
      animate="rest"
      whileHover="hover"
      whileTap="tap"
      className={`relative inline-flex cursor-pointer rounded-pill ${wrapperClassName}`}
    >
      {plateContent}
    </motion.button>
  );
};

export default Button;
