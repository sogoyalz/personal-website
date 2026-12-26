import { Link } from 'react-router-dom'
import { timeline } from '../data/content'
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
      </div>
    </section>
  )
}
