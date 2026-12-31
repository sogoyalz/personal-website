import { useRef } from 'react'
import { motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion'
import { techMarquee } from '../data/content'

const SPEED = 50 / 45 // percent of the track per second

// Two copies of the list; the track wraps at -50% for a seamless loop.
// Scrolling pushes it along: faster scrolling, faster and more slanted text,
// and scrolling back up turns it around.
export default function TechMarquee() {
  const ref = useRef(null)
  const still = useReducedMotion()
  const inView = useInView(ref)
  const { scrollY } = useScroll()
  const push = useSpring(useVelocity(scrollY), { stiffness: 220, damping: 50 })
  const skewX = useTransform(push, [-3000, 3000], [7, -7])
  const offset = useMotionValue(0)
  const x = useTransform(offset, (value) => `${value}%`)
  const direction = useRef(1)

  useAnimationFrame((_, delta) => {
    if (still || !inView) return
    const velocity = push.get()
    if (Math.abs(velocity) > 40) direction.current = Math.sign(velocity)
    const boost = 1 + Math.min(Math.abs(velocity) / 350, 8)
    const next = offset.get() - direction.current * SPEED * boost * (Math.min(delta, 100) / 1000)
    offset.set(((next % 50) - 50) % 50)
  })

  return (
    <section ref={ref} aria-label="Toolbox" className="overflow-hidden border-y border-line py-7">
      <motion.div style={still ? undefined : { x, skewX }} className="flex w-max will-change-transform">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
            {techMarquee.map((tool, i) => (
              <li key={tool} className="display flex items-center whitespace-nowrap text-[clamp(1.8rem,4vw,3.4rem)] !leading-none">
                {i % 2 ? <em>{tool}</em> : tool}
                <span aria-hidden="true" className="mx-8 h-2 w-2 rounded-full bg-accent" />
              </li>
            ))}
          </ul>
        ))}
      </motion.div>
    </section>
  )
}
