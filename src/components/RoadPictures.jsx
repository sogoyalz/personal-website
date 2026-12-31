import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { stamps } from '../data/content'
import { EASE_OUT } from '../hooks/useReveal'

// Lines that draw themselves the first time they are seen.
function Drawn({ delay = 0, ...props }) {
  const still = useReducedMotion()
  return <motion.path fill="none" initial={still ? false : { pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, delay, ease: EASE_OUT }} {...props} />
}

function Pop({ delay = 0, ...props }) {
  const still = useReducedMotion()
  return <motion.circle initial={still ? false : { scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay, ease: EASE_OUT }} {...props} />
}

function Probe() {
  return (
    <svg viewBox="0 0 600 400" className="h-full w-full" aria-hidden="true">
      <Drawn d="M70 60h460a14 14 0 0 1 14 14v252a14 14 0 0 1-14 14H70a14 14 0 0 1-14-14V74a14 14 0 0 1 14-14z" stroke="var(--color-line-strong)" />
      <Drawn d="M56 104H544M360 104V340" stroke="var(--color-line-strong)" delay={0.3} />
      {[82, 102, 122].map((cx, i) => <Pop key={cx} cx={cx} cy="82" r="5" fill={i ? 'var(--color-line-strong)' : 'var(--color-accent)'} delay={0.5 + i * 0.08} />)}
      <Drawn d="M88 150H250M88 178H310M88 206H280" stroke="var(--color-fg)" strokeWidth="8" strokeLinecap="round" delay={0.6} />
      <Drawn d="M88 260h100v44H88z" stroke="var(--color-accent)" strokeWidth="2" delay={0.9} />
      <Drawn d="M386 142h60M402 170h92M402 198h64M418 226h84M402 254h48M386 282h36" stroke="var(--color-muted)" strokeWidth="5" strokeLinecap="round" delay={0.8} />
      <Drawn d="M402 226l8 0" stroke="var(--color-accent)" strokeWidth="5" strokeLinecap="round" delay={1.4} />
    </svg>
  )
}

function Merges() {
  return (
    <svg viewBox="0 0 600 400" className="h-full w-full" aria-hidden="true">
      <Drawn d="M40 200H560" stroke="var(--color-fg)" strokeWidth="2" />
      {Array.from({ length: 6 }, (_, i) => {
        const x = 44 + i * 86
        const y = 200 + (i % 2 ? 1 : -1) * (56 + (i % 3) * 32)
        return (
          <g key={i}>
            <Drawn d={`M${x} 200C${x + 22} 200 ${x + 6} ${y} ${x + 28} ${y}H${x + 46}C${x + 68} ${y} ${x + 52} 200 ${x + 74} 200`} stroke="var(--color-accent)" strokeWidth="2" delay={0.3 + i * 0.18} />
            <Pop cx={x + 37} cy={y} r="7" fill="var(--color-accent)" delay={0.7 + i * 0.18} />
            <Pop cx={x + 74} cy="200" r="6" fill="var(--color-fg)" delay={1.1 + i * 0.18} />
          </g>
        )
      })}
    </svg>
  )
}

const PLACES = [
  'left-[5%] top-[8%] -rotate-12', 'right-[6%] top-[7%] rotate-6', 'left-[27%] top-[37%] -rotate-3',
  'left-[4%] bottom-[7%] rotate-[9deg]', 'right-[7%] bottom-[8%] -rotate-[8deg]',
]

const REACH = { left: -130, right: 130, top: -80, bottom: 80 }

function Stamps() {
  const still = useReducedMotion()
  // Touch screens keep the card for scrolling.
  const draggable = !still && window.matchMedia('(hover: hover) and (pointer: fine)').matches
  return (
    <div className="relative h-full overflow-hidden">
      {stamps.map((stamp, i) => (
        <div key={stamp.name} className={`absolute ${PLACES[i]}`}>
          <motion.div
            drag={draggable}
            dragConstraints={REACH}
            dragElastic={0.1}
            whileDrag={{ scale: 1.08 }}
            initial={still ? false : { scale: 1.7, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.15 * i, ease: EASE_OUT }}
            className={`select-none border-2 border-current p-1 text-center ${draggable ? 'cursor-grab active:cursor-grabbing' : ''} ${i % 2 ? 'rounded-[50%] text-accent' : 'rounded-lg text-fg'}`}
          >
            <div className={`border border-dashed border-current ${i % 2 ? 'rounded-[50%] px-8 py-5 max-sm:px-4 max-sm:py-3' : 'rounded px-5 py-3 max-sm:px-3 max-sm:py-2'}`}>
              <p className="label-micro !text-[0.55rem] !text-current">{stamp.top}</p>
              <p className="display my-1 whitespace-nowrap text-[clamp(0.95rem,1.7vw,1.6rem)] !text-current max-sm:text-[0.8rem]">{stamp.name}</p>
              <p className="label-micro !text-[0.55rem] !text-current">{stamp.bottom}</p>
            </div>
          </motion.div>
        </div>
      ))}
    </div>
  )
}

// A binary heap laid out level by level: node i hangs from node (i - 1) / 2.
const NODES = Array.from({ length: 55 }, (_, i) => {
  const level = Math.floor(Math.log2(i + 1))
  const place = i + 1 - 2 ** level
  return { x: ((place + 0.5) / 2 ** level) * 560 + 20, y: 50 + level * 62, level }
})

function Tree() {
  return (
    <svg viewBox="0 0 600 400" className="h-full w-full" aria-hidden="true">
      {NODES.slice(1).map((node, i) => {
        const parent = NODES[Math.floor(i / 2)]
        return <Drawn key={i} d={`M${parent.x} ${parent.y}L${node.x} ${node.y}`} stroke="var(--color-line-strong)" delay={node.level * 0.22} />
      })}
      {NODES.map((node, i) => <Pop key={i} cx={node.x} cy={node.y} r={9 - node.level} fill={i ? 'var(--color-fg)' : 'var(--color-accent)'} delay={0.2 + node.level * 0.22} />)}
    </svg>
  )
}

function Open() {
  return (
    <Link to="/contact" className="group grid h-full place-items-center p-6">
      <span className="grid h-full w-full place-items-center rounded-xl border-2 border-dashed border-line-strong transition-colors duration-300 group-hover:border-accent group-hover:bg-accent/10">
        <span className="text-center">
          <span className="display block text-[clamp(2.4rem,5vw,4.6rem)] transition-colors group-hover:!text-accent">+</span>
          <span className="label-micro mt-4 block !text-fg">Get in touch →</span>
        </span>
      </span>
    </Link>
  )
}

const pictures = { probe: Probe, merges: Merges, stamps: Stamps, tree: Tree, open: Open }

export default function RoadPicture({ id }) {
  const Picture = pictures[id]
  return <Picture />
}
