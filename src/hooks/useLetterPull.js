import { useEffect } from 'react'

const REST = 800
const PULL = 380

// Letters thin out as the cursor passes and settle back afterwards.
// The loop runs only while something is still moving.
export function useLetterPull(ref, enabled) {
  useEffect(() => {
    if (!enabled || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined
    const letters = [...ref.current.querySelectorAll('.hero-letter')].map((el) => ({ el, weight: REST }))
    let frame = 0
    let last = 0
    let pointer = null

    const tick = (now) => {
      const ease = 1 - Math.exp(-Math.min((now - last) / 1000, 0.05) * 9)
      last = now
      // Read every position before writing any style, to lay out once a frame.
      const targets = letters.map(({ el }) => {
        if (!pointer) return REST
        const box = el.getBoundingClientRect()
        const distance = Math.hypot(pointer.x - box.left - box.width / 2, pointer.y - box.top - box.height / 2)
        return REST - PULL * Math.max(0, 1 - distance / (window.innerWidth * 0.2)) ** 2
      })
      let moving = false
      letters.forEach((letter, i) => {
        const gap = targets[i] - letter.weight
        if (Math.abs(gap) < 1) return
        letter.weight += gap * ease
        letter.el.style.fontWeight = letter.weight.toFixed(0)
        moving = true
      })
      frame = moving ? requestAnimationFrame(tick) : 0
    }
    const wake = () => {
      if (frame) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }
    const onMove = (event) => {
      // Past the first screen the name is flying by; leave it alone.
      pointer = window.scrollY < window.innerHeight * 0.3 ? { x: event.clientX, y: event.clientY } : null
      wake()
    }
    const onLeave = () => {
      pointer = null
      wake()
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [ref, enabled])
}
