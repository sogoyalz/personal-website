import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { hero, heroFacts } from '../data/content'
import { useLetterPull } from '../hooks/useLetterPull'
import ResumeLink from './ui/ResumeLink'

const lines = hero.titleAccent.split(' ')

// Scrolling flies the visitor through the name and into the page.
export default function Hero() {
  const ref = useRef(null)
  const nameRef = useRef(null)
  const still = useReducedMotion()
  useLetterPull(nameRef, !still)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 7])
  // The fades span the whole scroll; see Word in Statement.jsx.
  const nameOpacity = useTransform(scrollYProgress, [0, 0.45, 0.95, 1], [1, 1, 0, 0])
  const edgeOpacity = useTransform(scrollYProgress, [0, 0.25, 1], [1, 0, 0])
  const edgeVisibility = useTransform(edgeOpacity, (value) => (value === 0 ? 'hidden' : 'visible'))
  const edge = still ? undefined : { opacity: edgeOpacity, visibility: edgeVisibility }

  return (
    <section ref={ref} data-field="sphere" data-fly={still ? undefined : ''} className={still ? 'relative' : 'relative h-[240svh]'}>
      <div className="sticky top-0 isolate flex h-svh min-h-[560px] flex-col justify-between overflow-hidden pb-10 pt-28">
        {/* Fades the particles out behind the menu and the facts. */}
        <motion.div aria-hidden="true" style={edge} className="pointer-events-none absolute inset-0 -z-[1]">
          <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-surface from-35% to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-44 bg-linear-to-t from-surface from-55% to-transparent max-lg:h-72" />
        </motion.div>
        <motion.div style={edge} className="wrap flex flex-wrap justify-between gap-x-8 gap-y-2">
          <span className="label-micro">{hero.titleRest}</span>
          <span className="label-micro inline-flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-dot" />
            Lubbock, Texas
          </span>
        </motion.div>

        <motion.h1 ref={nameRef} style={still ? undefined : { scale, opacity: nameOpacity }} aria-label={hero.titleAccent} className="display pointer-events-none px-4 py-8 text-center text-[clamp(3rem,17.5vw,17.5rem)] !leading-[0.84] !tracking-[-0.055em]">
          {lines.map((line, row) => (
            <span key={line} aria-hidden="true" className="hero-line">
              {[...line].map((letter, i) => (
                <span key={i} className="hero-letter" style={{ animationDelay: `${0.12 * row + 0.06 * Math.abs(i - (line.length - 1) / 2)}s` }}>{letter}</span>
              ))}
            </span>
          ))}
        </motion.h1>

        <motion.div style={edge} className="wrap flex flex-wrap items-end justify-between gap-8">
          <dl className="flex flex-wrap gap-x-14 gap-y-5">
            {heroFacts.map((fact) => (
              <div key={fact.label}>
                <dt className="label-micro">{fact.label}</dt>
                <dd className="label-micro mt-1 !text-fg">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-2">
            <Link to="/projects" className="btn-outline">View work</Link>
            <ResumeLink />
            <Link to="/contact" className="btn-outline">Get in touch</Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
