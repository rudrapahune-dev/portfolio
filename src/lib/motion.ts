import type { Variants, Transition } from "framer-motion";

export const editorialEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const editorialTransition: Transition = {
  duration: 0.65,
  ease: editorialEase,
};

export const viewportOnce = {
  once: true,
  margin: "-40px" as const,
};

export const clipRevealUp: Variants = {
  hidden: { clipPath: "inset(0 0 100% 0)", y: 24, opacity: 0 },
  visible: {
    clipPath: "inset(0 0 0% 0)",
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: editorialEase },
  },
};

export const clipRevealRight: Variants = {
  hidden: { clipPath: "inset(0 100% 0 0)", opacity: 0 },
  visible: {
    clipPath: "inset(0 0% 0 0)",
    opacity: 1,
    transition: { duration: 0.85, ease: editorialEase },
  },
};

export const blurToSharp: Variants = {
  hidden: { opacity: 0, filter: "blur(6px)", y: 8 },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: { duration: 0.6, ease: editorialEase },
  },
};

export const hairlineDraw: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.85, ease: editorialEase },
  },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.06,
    },
  },
};

export const staggerRow: Variants = {
  hidden: { opacity: 0, x: -10 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: editorialEase },
  },
};
