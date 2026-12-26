import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

// Fixed particle backdrop. A section can claim it with data-field="graph",
// "wave", "sphere" or "spiral"; the particles drift into that shape while the section
// crosses the middle of the screen, and back to open space otherwise.

const TAU = Math.PI * 2
const between = (min, max) => min + Math.random() * (max - min)

// Hub-and-spoke network, after the dependency graphs in Hydra Blast Radius.
function makeGraph() {
  const nodes = [[0, 0]]
  const edges = []
  for (let i = 0; i < 9; i++) {
    const angle = (i / 9) * TAU + between(-0.2, 0.2)
    const radius = between(0.4, 0.62)
    nodes.push([Math.cos(angle) * radius, Math.sin(angle) * radius])
    const hub = nodes.length - 1
    edges.push([0, hub])
    for (let j = 0; j < 3; j++) {
      const a = angle + between(-0.45, 0.45)
      const r = radius + between(0.28, 0.6)
      nodes.push([Math.cos(a) * r, Math.sin(a) * r])
      edges.push([hub, nodes.length - 1])
    }
  }
  return { nodes, edges }
}

function makeParticles(count) {
  const { nodes, edges } = makeGraph()
  const particles = Array.from({ length: count }, (_, i) => {
    const depth = Math.random()

    let graph
    if (i % 5 < 2) {
      const [x, y] = nodes[i % nodes.length]
      const a = between(0, TAU)
      const r = Math.random() ** 2 * 0.06
      graph = [x + Math.cos(a) * r, y + Math.sin(a) * r]
    } else {
      const [from, to] = edges[i % edges.length]
      const t = Math.random()
      graph = [0, 1].map((k) => nodes[from][k] + (nodes[to][k] - nodes[from][k]) * t + between(-0.006, 0.006))
    }

    const arm = ((i % 3) / 3) * TAU
    const reach = Math.sqrt(Math.random())
    const twist = arm + reach * 4.2 + between(-0.3, 0.3) * (1.2 - reach)

    return {
      depth,
      accent: Math.random() < 0.12,
      phase: between(0, TAU),
      field: [between(-1.1, 1.1), between(-1.1, 1.1)],
      wave: [between(-1.15, 1.15), between(-1, 1)],
      graph,
      sphere: [between(0, TAU), Math.acos(between(-1, 1))],
      spiral: [Math.cos(twist) * reach * 1.15, Math.sin(twist) * reach * 0.62],
      x: null,
      y: null,
    }
  })
  // Draw order groups by colour, so fillStyle changes only once per frame.
  return particles.sort((a, b) => a.accent - b.accent)
}

export default function ParticleField() {
  const canvasRef = useRef(null)
  const { pathname } = useLocation()
  const { theme } = useTheme()

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const styles = getComputedStyle(document.documentElement)
    const base = styles.getPropertyValue('--color-fg').trim()
    const accent = styles.getPropertyValue('--color-accent').trim()
    // Inner pages are mostly text, and phones put text over most of the
    // field, so the backdrop stays quieter there.
    const strength = (theme === 'dark' ? 1 : 0.8) * (pathname === '/' ? 1 : 0.4) * (window.innerWidth < 700 ? 0.55 : 1)

    let width, height, particles, frame
    let last = 0
    let shape = 'field'
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }

    const pickShape = () => {
      const middle = window.innerHeight / 2
      const active = [...document.querySelectorAll('[data-field]')].find((el) => {
        const { top, bottom } = el.getBoundingClientRect()
        return top < middle && bottom > middle
      })
      shape = active?.dataset.field ?? 'field'
    }

    const target = (p, time) => {
      const [u, v] = p[shape]
      if (shape === 'wave') {
        const lift = Math.sin(u * 3.2 + time * 0.25) * 0.2 + Math.sin(u * 7 - time * 0.18 + v * 2) * 0.05
        return [width / 2 + u * width * 0.5, height * 0.55 + (lift + v * (0.06 + 0.2 * u * u)) * height]
      }
      if (shape === 'field') {
        // Scroll parallax, wrapped so the field never runs out.
        const drift = v - (window.scrollY / height) * (0.08 + p.depth * 0.3)
        const wrapped = ((((drift + 1.1) % 2.2) + 2.2) % 2.2) - 1.1
        return [width / 2 + u * width * 0.5, height / 2 + wrapped * height * 0.5]
      }
      if (shape === 'sphere') {
        // u is longitude, v is latitude; the ball turns slowly.
        const radius = Math.min(width, height) * 0.44
        return [
          width / 2 + Math.sin(v) * Math.cos(u + time * 0.15) * radius,
          height / 2 + Math.cos(v) * radius,
        ]
      }
      const turn = time * (shape === 'spiral' ? 0.05 : 0.02)
      const scale = Math.max(width, height) * (shape === 'spiral' ? 0.5 : 0.42)
      const ratio = shape === 'spiral' ? 0.62 : 1
      const y = v / ratio
      return [
        width / 2 + (u * Math.cos(turn) - y * Math.sin(turn)) * scale,
        height / 2 + (u * Math.sin(turn) + y * Math.cos(turn)) * scale * ratio,
      ]
    }

    const draw = (now) => {
      const time = now / 1000
      // Time-based easing, so shapes form at the same speed at any frame rate.
      const elapsed = Math.min(time - last, 0.1)
      last = time
      pointer.x += (pointer.tx - pointer.x) * 0.05
      pointer.y += (pointer.ty - pointer.y) * 0.05
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = base
      let inAccent = false
      // The wave sits behind small text, so keep it quieter.
      const level = strength * (shape === 'wave' ? 0.55 : 1)
      for (const p of particles) {
        if (p.accent && !inAccent) {
          ctx.fillStyle = accent
          inAccent = true
        }
        const [tx, ty] = target(p, time)
        // Snap on the first frame and when a parallax wrap crosses the screen.
        if (p.x === null || (shape === 'field' && Math.abs(ty - p.y) > height * 0.9)) {
          p.x = tx
          p.y = ty
        }
        const ease = 1 - Math.exp(-elapsed * (2 + p.depth * 3))
        p.x += (tx - p.x) * ease
        p.y += (ty - p.y) * ease
        const size = 0.9 + p.depth ** 3 * 1.9
        ctx.globalAlpha = level * (0.35 + p.depth * 0.55) * (0.8 + 0.2 * Math.sin(time + p.phase))
        ctx.fillRect(p.x + pointer.x * p.depth * 24, p.y + pointer.y * p.depth * 24, size, size)
      }
    }

    const loop = (now) => {
      draw(now)
      frame = requestAnimationFrame(loop)
    }
    const start = () => {
      cancelAnimationFrame(frame)
      if (reduced) draw(0)
      else if (!document.hidden) frame = requestAnimationFrame(loop)
    }
    const resize = () => {
      // Mobile browser bars change only the height; don't reseed for those.
      const reseed = width !== window.innerWidth
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      if (reseed) particles = makeParticles(Math.round(Math.min(3600, Math.max(1100, width * 2.5))))
      start()
    }
    const onPointer = (event) => {
      pointer.tx = event.clientX / width - 0.5
      pointer.ty = event.clientY / height - 0.5
    }

    if (!reduced) {
      pickShape()
      window.addEventListener('scroll', pickShape, { passive: true })
      window.addEventListener('pointermove', onPointer, { passive: true })
      document.addEventListener('visibilitychange', start)
    }
    resize()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', pickShape)
      window.removeEventListener('pointermove', onPointer)
      document.removeEventListener('visibilitychange', start)
      window.removeEventListener('resize', resize)
    }
  }, [theme, pathname])

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 h-full w-full" />
}
