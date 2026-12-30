// Synced 1:1 with design/system/tokens.json and alongio-v1/src/styles/motion.ts.
// Durations are in seconds for motion.dev (`motion/react`).
export const motionTokens = {
  duration: {
    press: 0.09,
    release: 0.14,
    stateChange: 0.18,
    navigation: 0.22,
    sheetEnter: 0.24,
    sheetExit: 0.18,
    celebration: 0.48,
  },
  easing: {
    enter: [0.2, 0.8, 0.2, 1] as const,
    exit: [0.4, 0, 1, 1] as const,
  },
  spring: {
    mascot: {
      type: "spring" as const,
      mass: 1,
      stiffness: 260,
      damping: 30,
    },
  },
} as const;
