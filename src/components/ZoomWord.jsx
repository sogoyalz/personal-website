import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { projects } from '../data/content'

const COUNT = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'][projects.length] ?? projects.length
const ZOOM = 26

// Scrolling zooms through the O of CODE and out into the projects.
export default function ZoomWord() {
  const ref = useRef(null)
  const wordRef = useRef(null)
  const holeRef = useRef(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const origin = useMotionValue('50% 50%')
  const shift = useMotionValue(0)
  // Exponential, so the zoom feels like a steady speed.
  const scale = useTransform(scrollYProgress, (value) => ZOOM ** Math.max(0, (value - 0.12) / 0.88))
  const x = useTransform(() => shift.get() * Math.min(1, scrollYProgress.get() / 0.45))
  const opacity = useTransform(scrollYProgress, [0, 0.82, 0.97, 1], [1, 1, 0, 0])
  const labelOpacity = useTransform(scrollYProgress, [0, 0.12, 0.3, 1], [1, 1, 0, 0])

  useEffect(() => {
    if (still) return undefined
    const word = wordRef.current
    const measure = () => {
      const hole = holeRef.current
      // The last resize can arrive just after the page was left.
      if (!hole) return
      const center = hole.offsetLeft + hole.offsetWidth / 2
      origin.set(`${center}px 50%`)
      shift.set(word.offsetWidth / 2 - center)
    }
    const resize = new ResizeObserver(measure)
    resize.observe(word)
    return () => resize.disconnect()
  }, [still, origin, shift])

  return (
    <section ref={ref} data-field="sphere" className={still ? 'py-28' : 'h-[260svh]'}>
      <div className={`flex flex-col items-center justify-center overflow-hidden ${still ? '' : 'sticky top-0 h-svh'}`}>
        <motion.p style={still ? undefined : { opacity: labelOpacity }} className="font-mono text-[clamp(0.75rem,1.7vw,1.5rem)] uppercase tracking-[0.18em] text-body">
          {COUNT} ideas, turned into
        </motion.p>
        <motion.p ref={wordRef} style={still ? undefined : { scale, x, opacity, transformOrigin: origin }} className="display relative mt-6 whitespace-nowrap text-[clamp(5rem,29vw,31rem)] !leading-[0.8]">
          C<span ref={holeRef}>o</span>de
        </motion.p>
      </div>
    </section>
  )
}
