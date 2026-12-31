// Small canvas toys for the "off the clock" cards, one per hobby id.
// They are given the same things as the project scenes, plus hover: where the
// cursor is, or undefined.

const TAU = Math.PI * 2

// The countdown at the start of a film reel. A click starts it again.
function movies(ctx, { w, h, t, fg, accent, point, state }) {
  if (state.point !== point) {
    state.point = point
    state.from = t
  }
  const time = (t - (state.from ?? 0)) % 5
  const cx = w / 2
  const cy = h / 2
  const r = Math.min(w, h) * 0.32

  ctx.strokeStyle = fg
  ctx.fillStyle = fg
  ctx.globalAlpha = 0.16
  for (let i = -1; i < h / 26 + 1; i++) {
    const y = i * 26 + ((t * 40) % 26)
    ctx.fillRect(12, y, 9, 14)
    ctx.fillRect(w - 21, y, 9, 14)
  }
  ctx.beginPath()
  ctx.moveTo(34, cy)
  ctx.lineTo(w - 34, cy)
  ctx.moveTo(cx, 0)
  ctx.lineTo(cx, h)
  ctx.stroke()

  ctx.globalAlpha = 0.85
  ctx.fillStyle = accent
  ctx.beginPath()
  ctx.moveTo(cx, cy)
  ctx.arc(cx, cy, r, -TAU / 4, -TAU / 4 + (time % 1) * TAU)
  ctx.fill()
  ctx.globalAlpha = 0.7
  for (const radius of [r, r * 0.86]) {
    ctx.beginPath()
    ctx.arc(cx, cy, radius, 0, TAU)
    ctx.stroke()
  }
  ctx.globalAlpha = 1
  ctx.fillStyle = fg
  ctx.font = `800 ${r}px "Archivo Variable", sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(String(5 - Math.floor(time)), cx, cy + r * 0.05)
  ctx.textBaseline = 'alphabetic'
}

// A ruled page. The pen loops along on its own, or follows the cursor.
function poetry(ctx, { w, h, t, fg, accent, hover, state }) {
  const lines = 5
  const gap = h / (lines + 1)
  ctx.strokeStyle = fg
  ctx.globalAlpha = 0.14
  for (let i = 1; i <= lines; i++) {
    ctx.beginPath()
    ctx.moveTo(w * 0.08, gap * i)
    ctx.lineTo(w * 0.92, gap * i)
    ctx.stroke()
  }

  const written = (time) => {
    const row = Math.floor(time / 4)
    const along = (time % 4) / 4
    const loop = time * 11
    return {
      row,
      x: w * (0.12 + along * 0.74) + Math.cos(loop) * gap * 0.3,
      y: gap * (1 + (row % lines)) - gap * 0.22 + Math.sin(loop) * gap * (0.2 + 0.1 * Math.sin(time * 5)),
    }
  }
  state.ink ??= []
  const from = state.t ?? Math.max(0, t - 2)
  // Close steps in time keep the automatic loops round at any frame rate.
  const steps = Math.min(120, Math.ceil((t - from) * 120))
  if (hover) state.ink.push({ ...hover, t, own: true })
  else for (let i = 1; i <= steps; i++) state.ink.push({ ...written(from + ((t - from) * i) / steps), t, own: false })
  state.t = t
  state.ink = state.ink.filter((dot) => t - dot.t < 7)

  ctx.lineWidth = 2
  ctx.lineCap = 'round'
  for (let i = 1; i < state.ink.length; i++) {
    const a = state.ink[i - 1]
    const b = state.ink[i]
    if (a.own !== b.own || a.row !== b.row) continue
    ctx.globalAlpha = Math.max(0, 1 - (t - b.t) / 7)
    ctx.beginPath()
    ctx.moveTo(a.x, a.y)
    ctx.lineTo(b.x, b.y)
    ctx.stroke()
  }
  const nib = state.ink.at(-1)
  if (!nib) return
  ctx.globalAlpha = 1
  ctx.fillStyle = accent
  ctx.beginPath()
  ctx.arc(nib.x, nib.y, 5, 0, TAU)
  ctx.fill()
}

const CLIPS = [
  [[0, 0.22], [0.23, 0.2], [0.44, 0.31], [0.76, 0.24]],
  [[0.12, 0.24], [0.52, 0.16], [0.7, 0.2]],
]

// An editing timeline. The playhead follows the cursor, or plays by itself.
function editing(ctx, { w, h, t, fg, accent, hover, state }) {
  const left = w * 0.07
  const span = w * 0.86
  const goal = hover ? Math.min(1, Math.max(0, (hover.x - left) / span)) : (t / 9) % 1
  state.head = hover ? (state.head ?? goal) + (goal - (state.head ?? goal)) * 0.25 : goal
  const head = state.head
  const row = h * 0.17

  ctx.fillStyle = fg
  CLIPS.forEach((clips, track) => {
    for (const [from, length] of clips) {
      const active = head >= from && head <= from + length
      ctx.globalAlpha = active ? 0.85 : 0.2
      ctx.beginPath()
      ctx.roundRect(left + from * span, h * 0.24 + track * row * 1.15, length * span, row, 5)
      ctx.fill()
    }
  })
  const bars = 64
  for (let i = 0; i < bars; i++) {
    const at = i / (bars - 1)
    const loud = Math.abs(Math.sin(i * 1.7) * Math.sin(i * 0.33 + 1)) * 0.8 + 0.2
    ctx.globalAlpha = at <= head ? 0.8 : 0.22
    ctx.fillRect(left + at * span - 1, h * 0.76 - (loud * row) / 2, 2, loud * row)
  }
  const x = left + head * span
  ctx.globalAlpha = 1
  ctx.fillStyle = accent
  ctx.fillRect(x - 1, h * 0.17, 2, h * 0.7)
  ctx.beginPath()
  ctx.arc(x, h * 0.17, 5, 0, TAU)
  ctx.fill()
  const frames = Math.floor(head * 24 * 40)
  ctx.globalAlpha = 0.7
  ctx.fillStyle = fg
  ctx.textAlign = 'left'
  ctx.fillText(`00:00:${String(Math.floor(frames / 24)).padStart(2, '0')}:${String(frames % 24).padStart(2, '0')}`, left, h * 0.12)
}

export const hobbyScenes = { movies, poetry, editing }
