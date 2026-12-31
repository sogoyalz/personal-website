// Canvas scenes for the homepage project story, one per project id.
// Each explains the idea behind the project; none of them show real data.
// draw(ctx, { w, h, t, fg, accent, point, state }): t is seconds since the scene
// opened, point is the last click, state is scratch space that lives with the scene.

const TAU = Math.PI * 2
const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v))
const rand = (n) => {
  const x = Math.sin(n * 127.1 + 11.7) * 43758.5453
  return x - Math.floor(x)
}

function label(ctx, text, x, y, { align = 'left', alpha = 0.6 } = {}) {
  ctx.globalAlpha = alpha
  ctx.textAlign = align
  ctx.fillText(text.toUpperCase(), x, y)
}

function line(ctx, x1, y1, x2, y2) {
  ctx.beginPath()
  ctx.moveTo(x1, y1)
  ctx.lineTo(x2, y2)
  ctx.stroke()
}

function dot(ctx, x, y, r) {
  ctx.beginPath()
  ctx.arc(x, y, r, 0, TAU)
  ctx.fill()
}

// Order book above; below, the same update in a shared queue and in its own.
function ticktangle(ctx, { w, h, t, fg, accent }) {
  const mid = w / 2
  const rows = 7
  const top = h * 0.14
  const step = (h * 0.42) / rows
  ctx.fillStyle = fg
  label(ctx, 'Bids', mid - 10, top - 14, { align: 'right' })
  label(ctx, 'Asks', mid + 10, top - 14)
  for (let i = 0; i < rows; i++) {
    const size = (side) => {
      const tick = t * 1.6 + rand(i + side) * 5
      const a = rand(Math.floor(tick) + i * 13 + side)
      const b = rand(Math.floor(tick) + 1 + i * 13 + side)
      return (0.2 + 0.8 * (a + (b - a) * clamp((tick % 1) * 4))) * (0.45 + i * 0.09) * w * 0.4
    }
    ctx.globalAlpha = 0.75 - i * 0.07
    ctx.fillStyle = fg
    ctx.fillRect(mid - 4 - size(0), top + i * step, size(0), step * 0.62)
    ctx.fillStyle = accent
    ctx.fillRect(mid + 4, top + i * step, size(50), step * 0.62)
  }

  const left = w * 0.08
  const span = w * 0.84
  const deadline = left + span * 0.66
  const progress = clamp((t % 5) / 3.2)
  const lanes = [
    { name: 'Shared queue', blocks: [[0.05, 0.36], [0.42, 0.36]], result: 'late' },
    { name: 'Own queue', blocks: [[0.05, 0.36]], result: 'on time' },
  ]
  lanes.forEach(({ name, blocks, result }, i) => {
    const y = h * 0.7 + i * h * 0.14
    ctx.fillStyle = fg
    label(ctx, name, left, y - 8)
    blocks.forEach(([start, length], n) => {
      const mine = n === blocks.length - 1
      ctx.fillStyle = mine ? accent : fg
      ctx.globalAlpha = mine ? 0.9 : 0.35
      ctx.fillRect(left + span * start, y, span * clamp(progress - start, 0, length), h * 0.045)
    })
    const [start, length] = blocks.at(-1)
    ctx.fillStyle = fg
    if (progress > start + length) label(ctx, result, left + span, y + h * 0.035, { align: 'right', alpha: 1 })
  })
  ctx.strokeStyle = fg
  ctx.globalAlpha = 0.7
  ctx.setLineDash([4, 4])
  line(ctx, deadline, h * 0.65, deadline, h * 0.92)
  ctx.setLineDash([])
}

// Orders go out, replies come back, and every third reply is lost.
function faultline(ctx, { w, h, t, fg, accent }) {
  const bot = w * 0.2
  const exchange = w * 0.8
  const top = h * 0.16
  const row = h * 0.17
  ctx.fillStyle = fg
  label(ctx, 'Trading bot', bot, top - 16, { align: 'center' })
  label(ctx, 'Exchange', exchange, top - 16, { align: 'center' })
  ctx.strokeStyle = fg
  ctx.globalAlpha = 0.3
  line(ctx, bot, top, bot, h * 0.94)
  line(ctx, exchange, top, exchange, h * 0.94)

  const clock = t * 0.8 + 3
  for (let k = Math.max(0, Math.floor(clock) - 5); k <= clock; k++) {
    const y = h * 0.8 - (clock - k - 1) * row
    const age = clock - k
    const lost = k % 3 === 2
    const fade = clamp((y - top) / (row * 0.8))
    const out = clamp(age * 2)
    const back = clamp(age * 2 - 1, 0, lost ? 0.5 : 1)
    ctx.strokeStyle = fg
    ctx.fillStyle = fg
    ctx.globalAlpha = 0.75 * fade
    const outX = bot + (exchange - bot) * out
    line(ctx, bot, y, outX, y + row * 0.3 * out)
    dot(ctx, outX, y + row * 0.3 * out, 3)
    if (!back) continue
    ctx.strokeStyle = lost ? accent : fg
    ctx.fillStyle = lost ? accent : fg
    ctx.globalAlpha = (lost ? 1 : 0.4) * fade
    const x = exchange + (bot - exchange) * back
    const yy = y + row * 0.35 + row * 0.3 * back
    line(ctx, exchange, y + row * 0.35, x, yy)
    if (lost && back === 0.5) {
      line(ctx, x - 6, yy - 6, x + 6, yy + 6)
      line(ctx, x + 6, yy - 6, x - 6, yy + 6)
      label(ctx, 'Reply lost', x - 14, yy + 4, { align: 'right', alpha: fade })
    }
  }
}

// Reels slide past until the count meets the chosen limit.
function doomscroll(ctx, { w, h, t, fg, accent }) {
  const limit = 12
  const beat = (t * 1.5) % (limit + 5)
  const count = Math.min(limit, Math.floor(beat))
  const stopped = count === limit
  const ph = h * 0.8
  const pw = Math.min(ph * 0.52, w * 0.42)
  const px = w * 0.3 - pw / 2
  const py = h * 0.1

  ctx.save()
  ctx.beginPath()
  ctx.roundRect(px, py, pw, ph, 18)
  ctx.clip()
  const slide = stopped ? 0 : 1 - (1 - clamp((beat % 1) * 2.4)) ** 3
  for (let i = 0; i < 2; i++) {
    const n = count + i
    const y = py + (i - slide) * ph
    ctx.fillStyle = n % 4 === 1 ? accent : fg
    ctx.globalAlpha = stopped ? 0.1 : 0.12 + rand(n) * 0.25
    ctx.fillRect(px + 8, y + 8, pw - 16, ph - 16)
    ctx.fillStyle = fg
    ctx.globalAlpha = stopped ? 0.15 : 0.6
    ctx.fillRect(px + 22, y + ph - 58, pw * 0.5, 5)
    ctx.fillRect(px + 22, y + ph - 44, pw * 0.34, 5)
  }
  ctx.restore()
  ctx.strokeStyle = fg
  ctx.globalAlpha = 0.6
  ctx.beginPath()
  ctx.roundRect(px, py, pw, ph, 18)
  ctx.stroke()

  const cx = w * 0.73
  const cy = h * 0.48
  const r = Math.min(w * 0.17, h * 0.22)
  ctx.lineWidth = 5
  ctx.globalAlpha = 0.15
  ctx.beginPath()
  ctx.arc(cx, cy, r, 0, TAU)
  ctx.stroke()
  ctx.strokeStyle = accent
  ctx.globalAlpha = 1
  ctx.beginPath()
  ctx.arc(cx, cy, r, -TAU / 4, -TAU / 4 + (TAU * count) / limit)
  ctx.stroke()
  ctx.lineWidth = 1
  ctx.fillStyle = fg
  ctx.textAlign = 'center'
  const small = ctx.font
  ctx.font = `800 ${Math.round(r * 0.75)}px "Archivo Variable", sans-serif`
  ctx.fillText(count, cx, cy + r * 0.27)
  ctx.font = small
  label(ctx, stopped ? 'Limit reached' : 'Reels today', cx, cy + r + 28, { align: 'center', alpha: stopped ? 1 : 0.6 })
}

// What was said, written and run, replayed on one timeline.
function thinktrace(ctx, { w, h, t, fg, accent }) {
  const left = w * 0.08
  const span = w * 0.84
  const head = (t * 0.14) % 1.1
  const shade = (at) => (at < head ? 0.9 : 0.18)
  ctx.fillStyle = fg
  label(ctx, 'Said', left, h * 0.14)
  const bars = Math.floor(span / 7)
  for (let i = 0; i < bars; i++) {
    const at = i / bars
    const talking = Math.sin(at * 19) > -0.45 ? 1 : 0.12
    const size = (0.15 + rand(i) * 0.85) * talking * h * 0.17
    ctx.globalAlpha = shade(at)
    ctx.fillRect(left + at * span, h * 0.27 - size / 2, 3, size)
  }
  label(ctx, 'Wrote', left, h * 0.46)
  for (let i = 0; i < 6; i++) {
    const start = 0.06 + i * 0.13
    const length = 0.12 + rand(i + 40) * 0.12
    ctx.globalAlpha = 0.12
    ctx.fillRect(left + span * start, h * 0.5 + i * h * 0.036, span * length, 5)
    ctx.globalAlpha = 0.9
    ctx.fillRect(left + span * start, h * 0.5 + i * h * 0.036, span * clamp(head - start, 0, length), 5)
  }
  label(ctx, 'Ran', left, h * 0.81)
  ;[0.34, 0.56, 0.72, 0.9].forEach((at, i) => {
    const passed = i > 1
    ctx.globalAlpha = shade(at)
    ctx.fillStyle = passed ? accent : fg
    ctx.strokeStyle = fg
    ctx.beginPath()
    ctx.arc(left + at * span, h * 0.87, 6, 0, TAU)
    if (passed) ctx.fill()
    else ctx.stroke()
  })
  ctx.strokeStyle = accent
  ctx.globalAlpha = 1
  const x = left + clamp(head) * span
  line(ctx, x, h * 0.1, x, h * 0.93)
}

const graph = (() => {
  const nodes = [[0, 0]]
  const edges = []
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * TAU + rand(i) * 0.5
    nodes.push([Math.cos(angle) * 0.42, Math.sin(angle) * 0.42])
    const hub = nodes.length - 1
    edges.push([0, hub])
    for (let j = 0; j < 3; j++) {
      const a = angle + (j - 1) * 0.32
      const r = 0.72 + rand(i * 3 + j) * 0.24
      nodes.push([Math.cos(a) * r, Math.sin(a) * r])
      edges.push([hub, nodes.length - 1])
    }
  }
  return { nodes, edges }
})()

function distances(source) {
  const found = new Map([[source, 0]])
  const queue = [source]
  for (const node of queue) {
    for (const [a, b] of graph.edges) {
      const next = a === node ? b : b === node ? a : null
      if (next !== null && !found.has(next)) {
        found.set(next, found.get(node) + 1)
        queue.push(next)
      }
    }
  }
  return found
}

// Click any package to compromise it and watch what it can reach.
function hydra(ctx, { w, h, t, fg, accent, point, state }) {
  const place = ([x, y]) => [w / 2 + x * w * 0.44, (h - 30) * 0.5 + y * (h - 30) * 0.44]
  if (state.source === undefined) Object.assign(state, { source: 7, since: t, reach: distances(7) })
  let next = null
  if (point && point !== state.point) {
    state.point = point
    const gap = (node) => Math.hypot(place(node)[0] - point.x, place(node)[1] - point.y)
    next = graph.nodes.reduce((best, node, i) => (gap(node) < gap(graph.nodes[best]) ? i : best), 0)
  } else if (t - state.since > 6) {
    next = (state.source + 5) % graph.nodes.length
  }
  if (next !== null) Object.assign(state, { source: next, since: t, reach: distances(next) })

  const wave = (t - state.since) / 0.75
  ctx.strokeStyle = fg
  for (const [a, b] of graph.edges) {
    const [near, far] = state.reach.get(a) < state.reach.get(b) ? [a, b] : [b, a]
    const [x1, y1] = place(graph.nodes[near])
    const [x2, y2] = place(graph.nodes[far])
    ctx.strokeStyle = fg
    ctx.globalAlpha = 0.25
    line(ctx, x1, y1, x2, y2)
    const run = clamp(wave - state.reach.get(near))
    if (!run) continue
    ctx.strokeStyle = accent
    ctx.globalAlpha = 0.9
    line(ctx, x1, y1, x1 + (x2 - x1) * run, y1 + (y2 - y1) * run)
  }
  let reached = 0
  graph.nodes.forEach((node, i) => {
    const hit = wave >= state.reach.get(i)
    reached += hit
    const [x, y] = place(node)
    ctx.fillStyle = hit ? accent : fg
    ctx.globalAlpha = 1
    dot(ctx, x, y, i === state.source ? 9 : 5)
    if (i === state.source) {
      ctx.strokeStyle = accent
      ctx.globalAlpha = 1 - (t % 1.4) / 1.4
      ctx.beginPath()
      ctx.arc(x, y, 9 + (t % 1.4) * 22, 0, TAU)
      ctx.stroke()
    }
  })
  ctx.fillStyle = fg
  label(ctx, 'Click a package', 20, h - 18, { alpha: 0.8 })
  label(ctx, `${reached} of ${graph.nodes.length} reached`, w - 20, h - 18, { align: 'right', alpha: 0.8 })
}

// Candles forming one tick at a time.
function bluechip(ctx, { w, h, t, fg, accent }) {
  const width = Math.max(14, w / 26)
  const visible = Math.ceil(w / width) + 1
  const clock = t * 0.9 + 60
  const now = Math.floor(clock)
  const price = (n) => Math.sin(n * 0.21) * 0.5 + Math.sin(n * 0.07 + 2) * 0.6 + (rand(n) - 0.5) * 0.55
  const toY = (value) => h * 0.48 - value * h * 0.25
  let last = 0
  for (let i = 0; i < visible; i++) {
    const n = now - i
    const part = i === 0 ? clock % 1 : 1
    const open = price(n)
    const close = open + (price(n + 1) - open) * part + (i === 0 ? Math.sin(t * 9) * 0.03 : 0)
    if (i === 0) last = close
    const x = w * 0.86 - (i + (clock % 1)) * width
    const up = close >= open
    ctx.fillStyle = up ? accent : fg
    ctx.strokeStyle = ctx.fillStyle
    ctx.globalAlpha = up ? 0.95 : 0.5
    const wick = 0.1 + rand(n + 9) * 0.16
    line(ctx, x, toY(Math.max(open, close) + wick * part), x, toY(Math.min(open, close) - wick * part))
    ctx.fillRect(x - width * 0.3, Math.min(toY(open), toY(close)), width * 0.6, Math.max(2, Math.abs(toY(open) - toY(close))))
  }
  ctx.strokeStyle = accent
  ctx.globalAlpha = 0.8
  ctx.setLineDash([3, 5])
  line(ctx, 0, toY(last), w, toY(last))
  ctx.setLineDash([])
}

export const scenes = { ticktangle, faultline, doomscroll, thinktrace, 'hydra-blast-radius': hydra, bluechip }
