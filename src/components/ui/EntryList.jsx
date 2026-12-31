import { motion, useReducedMotion } from 'framer-motion'
import { EASE_OUT } from '../../hooks/useReveal'

const row = { shown: { transition: { staggerChildren: 0.06 } } }
const rule = { hidden: { scaleX: 0 }, shown: { scaleX: 1, transition: { duration: 1.3, ease: EASE_OUT } } }
const cell = { hidden: { opacity: 0, y: 40 }, shown: { opacity: 1, y: 0, transition: { duration: 1.1, ease: EASE_OUT } } }

// Ruled list used for experience, education and recognition. As a row comes
// into view its line draws across and its cells rise one after the other.
// With `highlight`, a row floods with the accent colour under the cursor.
// Each entry: { key, title, note, body, tags, aside }
export default function EntryList({ entries, highlight = false }) {
  const still = useReducedMotion() || typeof IntersectionObserver === 'undefined'
  const columns = entries.some((entry) => entry.body)
    ? 'lg:grid-cols-[3rem_1.7fr_1fr_1.4fr_8.5rem]'
    : 'lg:grid-cols-[3rem_1.7fr_1.6fr_12rem]'

  return (
    <ol className="border-b border-line">
      {entries.map((entry, index) => (
        <motion.li
          key={entry.key}
          variants={row}
          initial={still ? false : 'hidden'}
          animate={still ? 'shown' : undefined}
          whileInView="shown"
          viewport={{ once: true, amount: 0.15 }}
          className={`group relative grid grid-cols-[2.25rem_1fr] gap-x-6 gap-y-3 py-9 ${columns}`}
        >
          {highlight && <span aria-hidden="true" className="absolute inset-y-0 -inset-x-5 origin-bottom scale-y-0 bg-[#ffd21f] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100 max-sm:hidden" />}
          <motion.span aria-hidden="true" variants={rule} className="absolute inset-x-0 top-0 h-px origin-left bg-line" />
          <motion.span aria-hidden="true" variants={cell} className={`label-micro relative pt-1.5 ${highlight ? 'group-hover:!text-fg' : ''}`}>{String(index + 1).padStart(2, '0')}</motion.span>
          <motion.h3 variants={cell} className="display relative min-w-0 text-[clamp(1.4rem,2.2vw,2.3rem)] [overflow-wrap:anywhere] !leading-[0.98] !tracking-[-0.035em]">{entry.title}</motion.h3>
          <motion.p variants={cell} className="serif-note relative text-fg max-lg:col-start-2">{entry.note}</motion.p>
          {entry.body && <motion.div variants={cell} className="max-lg:col-start-2">
            <p className="text-[0.92rem] leading-relaxed text-body">{entry.body}</p>
            {entry.tags && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {entry.tags.map((tag) => <span key={tag} className="chip">{tag}</span>)}
              </div>
            )}
          </motion.div>}
          <motion.p variants={cell} className={`label-micro relative lg:pt-1.5 lg:text-right max-lg:col-start-2 ${highlight ? 'group-hover:!text-fg' : ''}`}>{entry.aside}</motion.p>
        </motion.li>
      ))}
    </ol>
  )
}
