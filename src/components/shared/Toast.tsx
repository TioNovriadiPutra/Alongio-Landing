import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { subscribeToast } from "../../utils";

const AUTO_HIDE_MS = 4500;

const TOAST_SPRING = {
  type: "spring" as const,
  stiffness: 260,
  damping: 22,
  mass: 0.9,
};

const Toast = () => {
  const [toastState, setToastState] = useState<{ id: number; message: string } | null>(null);

  const timerRef = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const handleClose = () => {
    clearTimer();
    setToastState(null);
  };

  useEffect(() => {
    const unsubscribe = subscribeToast((message) => {
      clearTimer();
      setToastState({ id: Date.now(), message });
      timerRef.current = window.setTimeout(() => {
        setToastState(null);
        timerRef.current = null;
      }, AUTO_HIDE_MS);
    });

    return () => {
      unsubscribe();
      clearTimer();
    };
  }, []);

  useEffect(() => {
    if (!toastState) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        clearTimer();
        setToastState(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toastState]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed inset-x-4 bottom-5 z-[70] flex justify-center sm:bottom-7"
    >
      <AnimatePresence mode="wait">
        {toastState && (
          <motion.div
            key={toastState.id}
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 20, scale: 0.94 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 12, scale: 0.96 }
            }
            transition={
              prefersReducedMotion ? { duration: 0 } : TOAST_SPRING
            }
            className="pointer-events-auto flex w-full max-w-[460px] items-center gap-3 rounded-[24px] border-2 border-ink bg-lavender p-3 text-ink shadow-sticker-sm sm:rounded-pill sm:px-3.5 sm:py-2.5"
          >
            <span
              aria-hidden="true"
              className="flex size-8 shrink-0 items-center justify-center rounded-[10px] border border-ink bg-yellow font-body text-[14px] font-bold leading-none text-ink"
            >
              ✦
            </span>

            <p className="min-w-0 flex-1 font-body text-[13.5px] font-bold leading-[19px] text-ink sm:text-[14px] sm:leading-[20px]">
              {toastState.message}
            </p>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Dismiss notification"
              className="-mr-1 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink transition-colors duration-150 ease-enter hover:bg-cream/70"
            >
              <svg
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                className="size-3.5"
              >
                <path
                  d="M3.5 3.5 L12.5 12.5 M12.5 3.5 L3.5 12.5"
                  stroke="var(--color-ink)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Toast;
