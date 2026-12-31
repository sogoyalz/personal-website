import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion'
import { techMarquee } from '../data/content'

const SPEED = 50 / 60 // percent of the track per second

// Two copies of the list; the track wraps at -50% for a seamless loop.
function Row({ x, skewX, outlined }) {
  return (
    <motion.div aria-hidden={outlined} style={x && { x, skewX }} className="flex w-max will-change-transform">
      {[0, 1].map((copy) => (
        <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
          {techMarquee.map((tool) => (
            <li key={tool} className="display flex items-center whitespace-nowrap text-[clamp(3rem,9.5vw,9.5rem)] !leading-[1.05]">
              <span className={outlined ? 'outlined' : ''}>{tool}</span>
              <span aria-hidden="true" className="mx-[3vw] h-[0.17em] w-[0.17em] rounded-full bg-accent" />
            </li>
          ))}
        </ul>
      ))}
    </motion.div>
  )
}

// Two rows running against each other. Scrolling pushes them along: faster
// scrolling, faster and more slanted text, and scrolling back up turns them
// around.
export default function TechMarquee() {
  const ref = useRef(null)
  const still = useReducedMotion()
  const inView = useInView(ref)
  const { scrollY } = useScroll()
  const push = useSpring(useVelocity(scrollY), { stiffness: 220, damping: 50 })
  const skewX = useTransform(push, [-3000, 3000], [7, -7])
  const offset = useMotionValue(0)
  const x = useTransform(offset, (value) => `${value}%`)
  const against = useTransform(offset, (value) => `${-50 - value}%`)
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
    <section ref={ref} aria-label="Toolbox" className="overflow-hidden py-24 max-sm:py-16">
      <Row x={still ? undefined : x} skewX={skewX} />
      <Row x={still ? undefined : against} skewX={skewX} outlined />
      <div className="wrap mt-12"><Link to="/skills" className="btn-outline">What I use them for →</Link></div>
    </section>
  )
}
