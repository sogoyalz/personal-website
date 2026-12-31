import { useState } from 'react'
import { degree } from '../data/content'
import CountUp from './ui/CountUp'
import Reveal from './ui/Reveal'
import SectionHeader from './ui/SectionHeader'

const WEEK = 7 * 24 * 60 * 60 * 1000
const start = Date.parse(degree.start)
const total = Math.round((Date.parse(degree.end) - start) / WEEK)
const now = Math.min(total - 1, Math.max(0, Math.floor((Date.now() - start) / WEEK)))

const weeks = Array.from({ length: total }, (_, index) => {
  const date = new Date(start + index * WEEK)
  return {
    month: date.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' }),
    text: degree.chapters.findLast(({ from }) => Date.parse(from) <= date.getTime()).text,
  }
})

const stats = [
  { value: '3.70', label: 'GPA, Dean’s Honor List', accent: true },
  { value: '2', label: 'Minors: AI and math' },
  { value: String(Math.round((now / total) * 100)), unit: '%', label: 'Of the program elapsed' },
]

export default function Education() {
  const [picked, setPicked] = useState(now)
  const week = weeks[picked]
  const pick = (event) => {
    const { week: index } = event.target.dataset
    if (index) setPicked(Number(index))
  }

  return (
    <section className="py-28 max-sm:py-20" aria-labelledby="education-heading">
      <div className="wrap">
        <SectionHeader label="(04) Education" titleId="education-heading" title={<>Class of<br /><em>2028</em></>} />
        <div className="mt-16 grid grid-cols-2 gap-x-14 gap-y-14 max-lg:grid-cols-1">
          <div className="flex flex-col justify-between gap-12">
            <div>
              <h3 className="display text-[clamp(1.5rem,2.6vw,2.6rem)]">Texas Tech University</h3>
              <p className="serif-note mt-3">B.S. in Computer Science, Honors College.</p>
              <p className="label-micro mt-5">Whitacre College of Engineering · Lubbock, TX</p>
            </div>
            <dl className="grid grid-cols-3 gap-x-5 border-t border-line pt-8">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse justify-end gap-3">
                  <dt className="label-micro">{stat.label}</dt>
                  <dd className={`display text-[clamp(2rem,4.2vw,4rem)] tabular-nums ${stat.accent ? '!text-accent' : ''}`}><CountUp value={stat.value} />{stat.unit}</dd>
                </div>
              ))}
            </dl>
          </div>

          <Reveal className="rounded-[18px] border border-line bg-card/80 p-7 max-sm:p-5">
            <div className="label-micro flex justify-between gap-4">
              <span className="!text-accent">Week {picked + 1} of {total}</span>
              <span>{week.month}</span>
            </div>
            <div aria-hidden="true" onPointerOver={pick} onPointerDown={pick} onPointerLeave={() => setPicked(now)} className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(20px,1fr))]">
              {weeks.map((_, i) => (
                <span key={i} data-week={i} className="grid aspect-square cursor-crosshair place-items-center">
                  <span className={`pointer-events-none h-2 w-2 rounded-full transition-transform duration-300 ${i === now ? 'bg-accent' : i < now ? 'bg-fg' : 'border border-line-strong'} ${i === picked ? 'scale-[1.8]' : ''}`} />
                </span>
              ))}
            </div>
            <p className="serif-note mt-6 min-h-[2.3em] border-t border-line pt-5"><span className="text-accent">Fig. 1.</span> {week.text}.</p>
            <p className="label-micro mt-2">One dot is one week. The highlighted one is now.</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
