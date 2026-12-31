import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { cancelFrame, frame, useReducedMotion } from 'framer-motion'
import { setSmoothScroll } from '../lib/smoothScroll'

// Wheel scrolling with inertia. Touch keeps the device's own scrolling.
export default function SmoothScroll() {
  const still = useReducedMotion()

  useEffect(() => {
    if (still) return undefined
    const lenis = new Lenis({ lerp: 0.1, autoRaf: false })
    // Framer's frame loop drives the scroll, so scroll-linked animations
    // update in the same frame instead of trailing by one.
    const update = ({ timestamp }) => lenis.raf(timestamp)
    frame.update(update, true)
    setSmoothScroll(lenis)
    return () => {
      cancelFrame(update)
      setSmoothScroll(null)
      lenis.destroy()
    }
  }, [still])

  return null
}
