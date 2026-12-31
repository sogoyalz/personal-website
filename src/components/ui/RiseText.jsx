import { Children, cloneElement, isValidElement, useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { EASE_OUT } from '../../hooks/useReveal'

// Splits a title into words, looking inside fragments and <em>.
// `wrap` puts a word back into the element it came from.
function toWords(node, wrap = (word) => word) {
  return Children.toArray(node).flatMap((child) => {
    if (!isValidElement(child)) {
      return String(child).split(/(\s+)/).filter(Boolean).map((text) => (text.trim() ? { content: wrap(text) } : { space: true }))
    }
    if (child.type === 'br') return [{ br: true }]
    if (typeof child.type !== 'string') return toWords(child.props.children, wrap)
    return toWords(child.props.children, (word) => cloneElement(child, { key: undefined }, word))
  })
}

// Each word rises out of its own clipped line, one after the other.
// The outer span is what is observed: the words start fully clipped, and an
// IntersectionObserver would never report them.
export default function RiseText({ children }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const still = useReducedMotion()
  if (still || typeof IntersectionObserver === 'undefined') return children

  const parts = toWords(children)
  return (
    <span ref={ref} className="block">
      {parts.map((part, i) => {
        if (part.br) return <br key={i} />
        if (part.space) return ' '
        const order = parts.slice(0, i).filter((other) => other.content).length
        return (
          <span key={i} className="rise-word">
            <motion.span
              className="inline-block"
              initial={{ y: '125%' }}
              animate={{ y: inView ? '0%' : '125%' }}
              transition={{ duration: 1.3, delay: order * 0.08, ease: EASE_OUT }}
            >
              {part.content}
            </motion.span>
          </span>
        )
      })}
    </span>
  )
}
