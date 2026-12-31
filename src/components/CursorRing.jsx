import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const spring = { stiffness: 420, damping: 34, mass: 0.5 }

// A ring that trails the normal cursor and opens up over anything clickable.
export default function CursorRing() {
  const [enabled] = useState(() => window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches)
  const [mode, setMode] = useState('hidden')
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, spring)
  const springY = useSpring(y, spring)

  useEffect(() => {
    if (!enabled) return undefined
    const onMove = (event) => {
      x.set(event.clientX)
      y.set(event.clientY)
      setMode(event.target.closest?.('a, button, canvas') ? 'over' : 'idle')
    }
    const onLeave = () => setMode('hidden')
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [enabled, x, y])

  if (!enabled) return null
  return (
    <motion.div aria-hidden="true" style={{ x: springX, y: springY }} className="pointer-events-none fixed left-0 top-0 z-[90]">
      <div className={`-ml-5 -mt-5 grid h-10 w-10 place-items-center rounded-full border transition duration-300 ${mode === 'hidden' ? 'scale-0' : mode === 'over' ? 'scale-125 border-accent bg-accent/15' : 'scale-90 border-muted'}`}>
        <span className={`h-1 w-1 rounded-full ${mode === 'over' ? 'bg-accent' : 'bg-fg'}`} />
      </div>
    </motion.div>
  )
}
