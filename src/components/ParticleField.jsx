import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

// Fixed particle backdrop, drawn on the GPU. A section can claim it with
// data-field="sphere", "graph", "wave" or "spiral"; the particles drift into
// that shape while the section crosses the middle of the screen, and back to
// open space otherwise. With data-fly, scrolling the section flies the camera
// through the shape.

const SHAPES = ['field', 'sphere', 'graph', 'wave', 'spiral']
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

// Eleven floats each: traits (depth, phase, accent), field, sphere, graph, spiral.
const LAYOUT = [['traits', 3], ['field', 2], ['sphere', 2], ['graph', 2], ['spiral', 2]]
const STRIDE = 11

function makeParticles(count) {
  const { nodes, edges } = makeGraph()
  const data = new Float32Array(count * STRIDE)
  for (let i = 0; i < count; i++) {
    let graph
    if (i % 5 < 2) {
      const [x, y] = nodes[i % nodes.length]
      const a = between(0, TAU)
      const r = Math.random() ** 2 * 0.07
      graph = [x + Math.cos(a) * r, y + Math.sin(a) * r]
    } else {
      const [from, to] = edges[i % edges.length]
      const t = Math.random()
      graph = [0, 1].map((k) => nodes[from][k] + (nodes[to][k] - nodes[from][k]) * t + between(-0.012, 0.012))
    }
    const reach = Math.sqrt(Math.random())
    const twist = ((i % 3) / 3) * TAU + reach * 4.2 + between(-0.3, 0.3) * (1.2 - reach)
    data.set([
      Math.random(), between(0, TAU), Math.random() < 0.1 ? 1 : 0,
      between(-1.1, 1.1), between(-1.1, 1.1),
      between(0, TAU), Math.acos(between(-1, 1)),
      ...graph,
      Math.cos(twist) * reach * 1.15, Math.sin(twist) * reach * 1.0,
    ], i * STRIDE)
  }
  return data
}

const VERTEX = `
precision highp float;
attribute vec3 traits;
attribute vec2 field, sphere, graph, spiral;
uniform vec2 size, pointer;
uniform float time, scroll, fly, ratio, strength;
uniform float early[5], late[5];
varying float alpha, accent;

vec2 turned(vec2 p, float a) {
  return vec2(p.x * cos(a) - p.y * sin(a), p.x * sin(a) + p.y * cos(a));
}

void main() {
  float depth = traits.x;
  float w[5];
  for (int i = 0; i < 5; i++) w[i] = mix(late[i], early[i], depth);

  // Scroll parallax, wrapped so the open field never runs out.
  float drift = mod(field.y - scroll * (0.08 + depth * 0.3) + 1.1, 2.2) - 1.1;
  vec2 open = vec2(field.x, drift) * size * 0.5;

  // A turning ball seen by a camera that can move into it.
  float around = sphere.x + time * 0.12;
  float shell = 1.0 + (depth - 0.5) * 0.16;
  vec3 ball = vec3(sin(sphere.y) * cos(around), cos(sphere.y), sin(sphere.y) * sin(around)) * shell;
  float away = mix(3.2, 0.1, fly) - ball.z;
  float near = 3.2 / max(away, 0.12);
  vec2 globe = ball.xy * near * min(size.x, size.y) * 0.45;
  float seen = smoothstep(0.12, 0.5, away) * mix(0.35, 1.0, smoothstep(-1.0, 0.7, ball.z));

  vec2 net = turned(graph, time * 0.02) * max(size.x, size.y) * 0.42;

  float lift = sin(field.x * 3.2 + time * 0.25) * 0.2 + sin(field.x * 7.0 - time * 0.18 + field.y * 2.0) * 0.05;
  vec2 wave = vec2(field.x * 0.52 * size.x, (0.05 + lift + field.y * (0.06 + 0.2 * field.x * field.x)) * size.y);

  vec2 galaxy = turned(spiral, time * 0.05) * max(size.x, size.y) * vec2(0.5, 0.31);

  vec2 at = open * w[0] + globe * w[1] + net * w[2] + wave * w[3] + galaxy * w[4];
  at += pointer * depth * 26.0;
  gl_Position = vec4(at.x / size.x * 2.0, -at.y / size.y * 2.0, 0.0, 1.0);

  float grown = mix(1.0, clamp(near, 0.7, 4.0), w[1]);
  gl_PointSize = (1.2 + depth * depth * depth * 1.8) * grown * ratio;
  // Shapes sit behind text, so open space and the wave stay quiet.
  float level = w[0] * 0.22 + w[1] * seen * 1.35 + w[2] * 0.5 + w[3] * 0.32 + w[4] * 0.75;
  alpha = strength * level * (0.3 + depth * 0.6) * (0.8 + 0.2 * sin(time + traits.y));
  accent = traits.z;
}`

const FRAGMENT = `
precision mediump float;
uniform vec3 base, highlight;
varying float alpha, accent;
void main() {
  float edge = 1.0 - smoothstep(0.3, 0.5, length(gl_PointCoord - 0.5));
  float a = alpha * edge;
  gl_FragColor = vec4(mix(base, highlight, accent) * a, a);
}`

function link(gl) {
  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null
}

const toRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)

export default function ParticleField() {
  const canvasRef = useRef(null)
  const { pathname } = useLocation()
  const { theme } = useTheme()

  useEffect(() => {
    const canvas = canvasRef.current
    const gl = canvas.getContext('webgl', { antialias: false, powerPreference: 'low-power' })
    const program = gl && link(gl)
    // The backdrop is decoration; without WebGL the page simply has none.
    if (!program) return undefined

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const small = window.innerWidth < 700
    const count = small ? 7000 : 22000
    const styles = getComputedStyle(document.documentElement)
    const color = (name) => toRgb(styles.getPropertyValue(name).trim())

    gl.useProgram(program)
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, makeParticles(count), gl.STATIC_DRAW)
    let offset = 0
    for (const [name, width] of LAYOUT) {
      const place = gl.getAttribLocation(program, name)
      gl.enableVertexAttribArray(place)
      gl.vertexAttribPointer(place, width, gl.FLOAT, false, STRIDE * 4, offset * 4)
      offset += width
    }
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

    const at = (name) => gl.getUniformLocation(program, name)
    const uniforms = Object.fromEntries(['size', 'pointer', 'time', 'scroll', 'fly', 'ratio', 'strength', 'early', 'late'].map((name) => [name, at(name)]))
    gl.uniform3fv(at('base'), color('--color-fg'))
    gl.uniform3fv(at('highlight'), color('--color-accent'))
    // Inner pages are mostly text, and phones put text over most of the
    // field, so the backdrop stays quieter there.
    gl.uniform1f(uniforms.strength, (theme === 'dark' ? 1 : 0.85) * (pathname === '/' ? 1 : 0.6) * (small ? 0.7 : 1))

    let width, height, frame
    let last = 0
    let fly = 0
    let shape = 0
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }

    const pickShape = () => {
      const middle = window.innerHeight / 2
      shape = 0
      for (const el of document.querySelectorAll('[data-field]')) {
        const box = el.getBoundingClientRect()
        if (box.top >= middle || box.bottom <= middle) continue
        shape = SHAPES.indexOf(el.dataset.field)
        const room = box.height - window.innerHeight
        fly = 'fly' in el.dataset && room > 0 ? Math.min(1, Math.max(0, -box.top / room)) : 0
        break
      }
    }
    // Without motion the backdrop is a still, open field.
    if (!reduced) pickShape()
    // Two sets of weights at different speeds, so particles do not move as one.
    const early = SHAPES.map((_, i) => Number(i === shape))
    const late = [...early]

    const draw = (now) => {
      if (!reduced) pickShape()
      const time = now / 1000
      const elapsed = Math.min(time - last, 0.1)
      last = time
      for (const [weights, speed] of [[early, 4], [late, 1.8]]) {
        const ease = 1 - Math.exp(-elapsed * speed)
        weights.forEach((value, i) => { weights[i] = value + (Number(i === shape) - value) * ease })
      }
      pointer.x += (pointer.tx - pointer.x) * 0.05
      pointer.y += (pointer.ty - pointer.y) * 0.05
      gl.uniform1fv(uniforms.early, early)
      gl.uniform1fv(uniforms.late, late)
      gl.uniform2f(uniforms.pointer, pointer.x, pointer.y)
      gl.uniform1f(uniforms.time, time % 10000)
      gl.uniform1f(uniforms.scroll, window.scrollY / height)
      gl.uniform1f(uniforms.fly, fly)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArrays(gl.POINTS, 0, count)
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
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uniforms.size, width, height)
      gl.uniform1f(uniforms.ratio, ratio)
      start()
    }
    const onPointer = (event) => {
      pointer.tx = event.clientX / width - 0.5
      pointer.ty = event.clientY / height - 0.5
    }

    if (!reduced) {
      window.addEventListener('pointermove', onPointer, { passive: true })
      document.addEventListener('visibilitychange', start)
    }
    resize()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onPointer)
      document.removeEventListener('visibilitychange', start)
      window.removeEventListener('resize', resize)
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    }
  }, [theme, pathname])

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 h-full w-full" />
}
