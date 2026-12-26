import { useEffect, useRef, useState } from 'react'
import { animate, AnimatePresence, motion } from 'framer-motion'

const DURATION = 1.1

// A short count-in, once per visit. index.css holds the hero letters until it ends.
function shouldPlay() {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return !sessionStorage.getItem('intro-seen')
  } catch {
    return false
  }
}

export default function Preloader() {
  const [playing, setPlaying] = useState(shouldPlay)
  const countRef = useRef(null)

  useEffect(() => {
    if (!playing) return undefined
    const root = document.documentElement
    root.dataset.intro = 'playing'
    const count = animate(0, 100, {
      duration: DURATION,
      ease: [0.6, 0, 0.3, 1],
      onUpdate: (value) => { countRef.current.textContent = String(Math.round(value)).padStart(3, '0') },
    })
    // A timer, not the animation, ends the intro, so it can never get stuck.
    const timer = setTimeout(() => {
      sessionStorage.setItem('intro-seen', '1')
      setPlaying(false)
    }, DURATION * 1000 + 150)
    return () => {
      delete root.dataset.intro
      count.stop()
      clearTimeout(timer)
    }
  }, [playing])

  return (
    <AnimatePresence>
      {playing && (
        <motion.div aria-hidden="true" exit={{ y: '-100%' }} transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }} className="fixed inset-0 z-[100] flex flex-col justify-between bg-surface py-7">
          <span className="wrap label-micro">Sourav Goyal</span>
          <span ref={countRef} className="wrap display text-right text-[clamp(6rem,22vw,18rem)] !leading-[0.8] tabular-nums">000</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
