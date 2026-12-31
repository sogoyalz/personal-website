import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { road } from '../data/content'
import RoadPicture from './RoadPictures'
import Reveal from './ui/Reveal'
import SectionHeader from './ui/SectionHeader'

// Winds down the middle between the stops; on narrow screens, down the left edge.
function trace({ width, height }) {
  if (width < 1024) return `M10 0V${height}`
  const step = height / road.length
  const middle = width / 2
  let d = `M${middle} 0`
  for (let i = 0; i < road.length; i++) {
    const bend = middle + (i % 2 ? -1 : 1) * 46
    d += `C${bend} ${step * (i + 0.3)} ${bend} ${step * (i + 0.7)} ${middle} ${step * (i + 1)}`
  }
  return d
}

// The line fills in as the visitor scrolls, with a marker at its tip. The
// bright line is never redrawn: a window slides down over it while the line
// itself stays put, so the browser only moves finished layers.
function Line({ target }) {
  const pathRef = useRef(null)
  const still = useReducedMotion()
  const [size, setSize] = useState(null)
  const { scrollYProgress } = useScroll({ target, offset: ['start center', 'end center'] })
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const cover = useMotionValue(0)
  const uncover = useTransform(cover, (value) => -value)

  const place = (progress) => {
    const path = pathRef.current
    if (!path) return
    const point = path.getPointAtLength(path.getTotalLength() * progress)
    x.set(point.x)
    y.set(point.y)
    cover.set(point.y - size.height)
  }
  useMotionValueEvent(scrollYProgress, 'change', place)

  useEffect(() => {
    const resize = new ResizeObserver(([entry]) => setSize({ width: entry.contentRect.width, height: entry.contentRect.height }))
    resize.observe(target.current)
    return () => resize.disconnect()
  }, [target])
  useEffect(() => {
    if (size) place(scrollYProgress.get())
  })

  if (!size) return null
  const d = trace(size)
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <svg width={size.width} height={size.height} className="absolute inset-0">
        <path ref={pathRef} d={d} fill="none" stroke="var(--color-line-strong)" strokeWidth="1.5" strokeDasharray="2 8" />
      </svg>
      <motion.div style={still ? undefined : { y: cover }} className="absolute inset-0 overflow-hidden will-change-transform">
        <motion.div style={still ? undefined : { y: uncover }} className="will-change-transform">
          <svg width={size.width} height={size.height}><path d={d} fill="none" stroke="var(--color-accent)" strokeWidth="2" /></svg>
        </motion.div>
      </motion.div>
      {!still && (
        <motion.div style={{ x, y }} className="absolute left-0 top-0 will-change-transform">
          <span className="absolute -left-5 -top-5 h-10 w-10 rounded-full bg-accent/20" />
          <span className="absolute -left-2 -top-2 h-4 w-4 rounded-full bg-accent" />
        </motion.div>
      )}
    </div>
  )
}

export default function Road() {
  const ref = useRef(null)
  return (
    <section className="py-28 max-sm:py-20" aria-labelledby="road-heading">
      <div className="wrap">
        <SectionHeader label="(07) The route" titleId="road-heading" title={<>The road<br /><em>so far</em></>} sub="Five stops since sophomore year. The last one is up to you." />
        <div ref={ref} className="relative mt-20">
          <Line target={ref} />
          <ol>
            {road.map((stop, i) => (
              <li key={stop.id} className="grid grid-cols-2 items-center gap-x-[clamp(8rem,13vw,13rem)] gap-y-7 py-16 max-lg:grid-cols-1 max-lg:py-12 max-lg:pl-12">
                <Reveal className={i % 2 ? '' : 'lg:order-2'}>
                  <p className="label-micro !text-accent">Stop {String(i + 1).padStart(2, '0')} · {stop.when}</p>
                  <h3 className="display mt-4 text-[clamp(2.4rem,5.4vw,5.4rem)]">{stop.big}</h3>
                  <p className="mt-3 font-serif text-[clamp(1.6rem,2.6vw,2.5rem)] italic leading-tight">{stop.line}</p>
                  <p className="mt-5 max-w-[42ch] text-[0.95rem] leading-relaxed text-body">{stop.body}</p>
                </Reveal>
                <Reveal className={`${stop.id === 'stamps' ? 'aspect-[3/2] max-sm:aspect-square' : 'aspect-[3/2]'} overflow-hidden rounded-[18px] border border-line bg-card/80`}>
                  <RoadPicture id={stop.id} />
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
