import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { statement } from '../data/content'

const words = statement.split(' ').map((raw) => {
  const [, before, accent, after] = raw.match(/^([^*]*)(?:\*([^*]+)\*)?(.*)$/)
  return { before, accent, after }
})

function Word({ word, progress, start, end, still }) {
  const opacity = useTransform(progress, [start, end], [0.16, 1])
  return (
    <motion.span style={{ opacity: still ? 1 : opacity }}>
      {word.before}
      {word.accent && <em className="font-serif text-[1.08em] text-accent">{word.accent}</em>}
      {word.after}{' '}
    </motion.span>
  )
}

// Homepage intro: the sentence lights up word by word as it is scrolled past.
export default function Statement() {
  const ref = useRef(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.55'] })

  return (
    <section data-field="graph" className="py-44 max-sm:py-28" aria-label="About">
      <div className="wrap">
        <span className="label-micro">(01) About</span>
        <p ref={ref} className="mt-10 max-w-[19ch] text-[clamp(2.3rem,6vw,5.6rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
          {words.map((word, i) => (
            <Word key={i} word={word} progress={scrollYProgress} start={i / words.length} end={(i + 1) / words.length} still={still} />
          ))}
        </p>
        <Link to="/about" className="btn-outline mt-14">More about me →</Link>
      </div>
    </section>
  )
}
