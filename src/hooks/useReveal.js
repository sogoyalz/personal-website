import { useRef } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

export const EASE_OUT = [0.16, 1, 0.3, 1]

// Scroll-reveal: the element rises and fades in the first time it is seen.
// Content is shown straight away when the visitor prefers reduced motion or
// the browser has no IntersectionObserver, so it can never stay hidden.
//
// Returns props to spread onto a framer-motion element, plus the ref to attach.
export function useReveal({ delay = 0, y = 36, duration = 1.1 } = {}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })
  const reduced = useReducedMotion()
  const shown = inView || reduced || typeof IntersectionObserver === 'undefined'

  return {
    ref,
    initial: reduced ? false : { opacity: 0, y },
    animate: shown ? { opacity: 1, y: 0 } : { opacity: 0, y },
    transition: reduced ? { duration: 0 } : { duration, delay, ease: EASE_OUT },
  }
}
