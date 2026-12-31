import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { statement } from '../data/content'

const words = statement.split(' ').map((raw) => {
  const [, before, accent, after] = raw.match(/^([^*]*)(?:\*([^*]+)\*)?(.*)$/)
  return { before, accent, after }
})

function Word({ word, progress, start, end, still }) {
  // Browsers run this fade natively, and without values at 0 and 1 they
  // drift away from the first and last ones. Span the whole scroll.
  const opacity = useTransform(progress, [0, start, end, 1], [0.16, 0.16, 1, 1])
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
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  return (
    <section ref={ref} data-field="graph" className={still ? 'py-28' : 'h-[230svh]'} aria-label="About">
      <div className={`wrap flex flex-col items-start justify-center ${still ? '' : 'sticky top-0 h-svh'}`}>
        <span className="label-micro">(01) About</span>
        <p className="mt-10 max-w-[19ch] text-[clamp(2.3rem,6vw,5.6rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
          {words.map((word, i) => (
            <Word key={i} word={word} progress={scrollYProgress} start={0.05 + (i / words.length) * 0.75} end={0.05 + ((i + 1) / words.length) * 0.75} still={still} />
          ))}
        </p>
        <Link to="/about" className="btn-outline mt-14">More about me →</Link>
      </div>
    </section>
  )
}
