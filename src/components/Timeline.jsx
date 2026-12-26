import { timeline } from '../data/content'
import EntryList from './ui/EntryList'
import SectionHeader from './ui/SectionHeader'

// An entry with several roles becomes one row per role.
const toRows = (entry) => (entry.roles ?? [entry]).map((role) => {
  const [title, detail] = role.title.split(' — ')
  return {
    key: `${entry.title}-${role.title}`,
    title,
    note: detail ? `${detail}, ${entry.org.split(/ · | — /)[0]}` : entry.roles ? entry.title : entry.org,
    body: role.desc,
    tags: role.tags,
    aside: role.date,
  }
})

const experience = timeline.filter((entry) => entry.category !== 'education').flatMap(toRows)
const education = timeline.filter((entry) => entry.category === 'education').flatMap(toRows)

export default function Timeline() {
  return (
    <>
      <section className="py-24">
        <div className="wrap">
          <SectionHeader as="h1" label="Experience" title={<>Work<br /><em>experience</em></>} sub="Teaching, mentoring, technical support, and product work." />
          <div className="mt-16"><EntryList entries={experience} /></div>
        </div>
      </section>
      <section className="py-24">
        <div className="wrap">
          <SectionHeader label="Education" title={<>Class of <em>2028</em></>} />
          <div className="mt-16"><EntryList entries={education} /></div>
        </div>
      </section>
    </>
  )
}
