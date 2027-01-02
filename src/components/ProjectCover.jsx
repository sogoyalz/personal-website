// Line-drawn cover art, one motif per kind of project.
const range = (n) => Array.from({ length: n }, (_, i) => i)

const motifs = {
  // Exposure spreading out from one compromised package.
  graph: () => (
    <>
      {range(5).map((i) => <circle key={i} cx="290" cy="80" r={28 + i * 34} opacity={1 - i * 0.17} />)}
      {range(11).map((i) => {
        const a = (i / 11) * Math.PI * 2
        const r = 62 + (i % 3) * 34
        const x = 290 + Math.cos(a) * r
        const y = 80 + Math.sin(a) * r
        return <g key={i}><path d={`M290 80L${x} ${y}`} opacity=".5" /><circle cx={x} cy={y} r="3" className="fill-fg" stroke="none" /></g>
      })}
      <circle cx="290" cy="80" r="9" className="fill-accent" stroke="none" />
    </>
  ),
  // The same post, over and over, until one stands out.
  feed: () => range(9).map((i) => (
    <rect key={i} x={118 + i * 30} y={18 + i * 5} width="66" height="112" rx="8" className={i === 6 ? 'fill-accent' : 'fill-card'} stroke={i === 6 ? 'none' : undefined} />
  )),
  // Two tastes overlapping.
  overlap: () => (
    <>
      {range(8).map((i) => <circle key={`a${i}`} cx="230" cy="80" r={12 + i * 11} opacity=".6" />)}
      {range(8).map((i) => <circle key={`b${i}`} cx="312" cy="80" r={12 + i * 11} opacity=".6" />)}
      <path d="M271 5a89 89 0 0 1 0 150a89 89 0 0 1 0-150Z" className="fill-accent" opacity=".75" stroke="none" />
    </>
  ),
  // A window onto a horizon.
  horizon: () => (
    <>
      <path d="M210 84a70 70 0 0 1 140 0Z" className="fill-accent" stroke="none" />
      {range(8).map((i) => <path key={i} d={`M0 ${84 + i * i * 1.7}H400`} opacity=".6" />)}
      {range(17).map((i) => <path key={`v${i}`} d={`M280 84L${-360 + i * 80} 180`} opacity=".4" />)}
    </>
  ),
  // Price candles, with the latest one picked out.
  candles: () => range(13).map((i) => {
    const y = 62 + Math.sin(i * 0.9) * 22 - i * 2
    const h = 20 + (i % 4) * 9
    const last = i === 12
    return (
      <g key={i} className={last ? 'stroke-accent' : undefined}>
        <path d={`M${29 + i * 28} ${y - 14}V${y + h + 14}`} />
        <rect x={22 + i * 28} y={y} width="14" height={h} rx="2" className={last ? 'fill-accent' : 'fill-card'} />
      </g>
    )
  }),
  // Contours, for scans and routes.
  contour: () => (
    <>
      {range(13).map((i) => (
        <path key={i} className={i === 5 ? 'stroke-accent' : undefined} strokeWidth={i === 5 ? 2.5 : 1} opacity={i === 5 ? 1 : 0.55}
          d={`M0 ${6 + i * 12}C90 ${-34 + i * 15} 150 ${66 + i * 7} 230 ${20 + i * 11}S350 ${-14 + i * 16} 400 ${24 + i * 10}`} />
      ))}
    </>
  ),
}

const byProject = {
  ticktangle: 'contour',
  'hydra-blast-radius': 'graph',
  thinktrace: 'overlap',
  faultline: 'horizon',
  doomscroll: 'feed',
  bluechip: 'candles',
}

export default function ProjectCover({ id }) {
  const draw = motifs[byProject[id]] ?? motifs.contour
  return (
    <svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true"
      className="absolute inset-0 h-full w-full stroke-line-strong transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.06]">
      {draw()}
    </svg>
  )
}
