import { useEffect, useRef } from 'react'
import { useTheme } from '../context/ThemeContext'

// Runs one canvas scene, and only while it is on screen. `draw` must be a
// stable function; see scenes.js for what it is given. With reduced motion it
// draws a single frame.
export default function ProjectScene({ draw }) {
  const canvasRef = useRef(null)
  const { theme } = useTheme()

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx || !draw) return undefined

    const styles = getComputedStyle(document.documentElement)
    const fg = styles.getPropertyValue('--color-fg').trim()
    const accent = styles.getPropertyValue('--color-accent').trim()
    const state = {}
    const opened = performance.now()
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame, point, hover
    let w = 0
    let h = 0

    const render = (t) => {
      ctx.clearRect(0, 0, w, h)
      ctx.lineWidth = 1
      ctx.font = '10px "Geist Mono Variable", monospace'
      if (w && h) draw(ctx, { w, h, t, fg, accent, point, hover, state })
    }
    const loop = (now) => {
      render(Math.max(0, now - opened) / 1000)
      frame = requestAnimationFrame(loop)
    }
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * ratio
      canvas.height = h * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      if (reduced) render(2)
    })
    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting && !reduced) frame = requestAnimationFrame(loop)
    })
    const onPointer = (event) => {
      point = { x: event.offsetX, y: event.offsetY }
    }
    const onMove = (event) => {
      hover = { x: event.offsetX, y: event.offsetY }
    }
    const onLeave = () => {
      hover = undefined
    }
    resize.observe(canvas)
    visible.observe(canvas)
    canvas.addEventListener('pointerdown', onPointer)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      visible.disconnect()
      canvas.removeEventListener('pointerdown', onPointer)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
    }
  }, [draw, theme])

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full touch-pan-y" />
}
