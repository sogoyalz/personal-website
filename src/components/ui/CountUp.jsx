import { useEffect, useRef } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

// Counts up to `value` ("3.70", "2028") the first time it is seen.
export default function CountUp({ value }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const still = useReducedMotion()

  useEffect(() => {
    if (!inView || still) return undefined
    const node = ref.current
    const end = Number(value)
    const decimals = value.split('.')[1]?.length ?? 0
    // Years start close by; counting up from zero would mean nothing.
    const controls = animate(end > 1000 ? end - 40 : 0, end, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (current) => { node.textContent = current.toFixed(decimals) },
    })
    return () => {
      controls.stop()
      node.textContent = value
    }
  }, [inView, still, value])

  return <span ref={ref}>{value}</span>
}
