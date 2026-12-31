import { Link } from 'react-router-dom'
import { experienceStats, timeline } from '../data/content'
import CountUp from './ui/CountUp'
import EntryList from './ui/EntryList'
import SectionHeader from './ui/SectionHeader'

const entries = timeline.filter((entry) => entry.featured).map((entry) => {
  const [title, detail] = entry.title.split(' — ')
  return { key: entry.title, title, note: detail ?? entry.org.split(' · ')[1], body: entry.summary, aside: entry.date }
})

export default function ExperiencePreview() {
  return (
    <section data-field="wave" className="py-28 max-sm:py-20" aria-labelledby="experience-heading">
      <div className="wrap">
        <SectionHeader label="(03) Experience" titleId="experience-heading" title={<>Teaching &amp;<br /><em>mentoring</em></>} sub="Current and recent roles at Texas Tech University." />
        <div className="mt-16"><EntryList entries={entries} /></div>
        <Link to="/journey" className="btn-outline mt-10">Full journey →</Link>
        <dl className="mt-20 grid grid-cols-4 gap-x-6 gap-y-10 border-t border-line pt-9 max-lg:grid-cols-2">
          {experienceStats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end gap-3">
              <dt className="label-micro">{stat.label}</dt>
              <dd className="display text-[clamp(2.8rem,6vw,5.4rem)] tabular-nums"><CountUp value={stat.value} /></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
