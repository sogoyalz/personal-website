import { useEffect, useRef } from 'react'
import { useTheme } from '../context/ThemeContext'
import { scenes } from '../data/scenes'

// Runs one canvas scene, and only while it is on screen.
export default function ProjectScene({ id }) {
  const canvasRef = useRef(null)
  const { theme } = useTheme()

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const draw = scenes[id]
    if (!ctx || !draw) return undefined

    const styles = getComputedStyle(document.documentElement)
    const fg = styles.getPropertyValue('--color-fg').trim()
    const accent = styles.getPropertyValue('--color-accent').trim()
    const state = {}
    const opened = performance.now()
    let frame, point
    let w = 0
    let h = 0

    const loop = (now) => {
      ctx.clearRect(0, 0, w, h)
      ctx.lineWidth = 1
      ctx.font = '10px "Geist Mono", monospace'
      if (w && h) draw(ctx, { w, h, t: Math.max(0, now - opened) / 1000, fg, accent, point, state })
      frame = requestAnimationFrame(loop)
    }
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * ratio
      canvas.height = h * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    })
    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) frame = requestAnimationFrame(loop)
    })
    const onPointer = (event) => {
      point = { x: event.offsetX, y: event.offsetY }
    }
    resize.observe(canvas)
    visible.observe(canvas)
    canvas.addEventListener('pointerdown', onPointer)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      visible.disconnect()
      canvas.removeEventListener('pointerdown', onPointer)
    }
  }, [id, theme])

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
}
