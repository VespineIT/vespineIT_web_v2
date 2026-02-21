import { Variants } from 'framer-motion'

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1]
export const EASE_IN_OUT_EXPO = [0.87, 0, 0.13, 1]
export const EASE_SPRING = { type: 'spring', stiffness: 300, damping: 30 }

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_OUT_EXPO },
  },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5 } },
}

export const clipReveal: Variants = {
  hidden: { clipPath: 'inset(0 0 100% 0)', opacity: 0 },
  visible: {
    clipPath: 'inset(0 0 0% 0)',
    opacity: 1,
    transition: { duration: 0.8, ease: EASE_OUT_EXPO },
  },
}

export const slideLeft: Variants = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: EASE_OUT_EXPO } },
}

export const slideRight: Variants = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: EASE_OUT_EXPO } },
}

export const scaleUp: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: EASE_OUT_EXPO } },
}

export const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

export const staggerFast: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
}

export const charReveal: Variants = {
  hidden: { y: '110%', opacity: 0 },
  visible: {
    y: '0%',
    opacity: 1,
    transition: { duration: 0.65, ease: EASE_OUT_EXPO },
  },
}

// Page transition variants
export const pageEnter: Variants = {
  initial: { opacity: 0, y: 20, filter: 'blur(8px)' },
  animate: {
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { duration: 0.6, ease: EASE_OUT_EXPO, delay: 0.1 },
  },
  exit: {
    opacity: 0, y: -10, filter: 'blur(4px)',
    transition: { duration: 0.3, ease: EASE_IN_OUT_EXPO },
  },
}

// Overlay sweep for page transition
export const pageOverlay: Variants = {
  initial: { scaleY: 0, transformOrigin: 'bottom center' },
  animate: {
    scaleY: 1, transformOrigin: 'bottom center',
    transition: { duration: 0.4, ease: EASE_IN_OUT_EXPO },
  },
  exit: {
    scaleY: 0, transformOrigin: 'top center',
    transition: { duration: 0.4, ease: EASE_IN_OUT_EXPO, delay: 0.05 },
  },
}
