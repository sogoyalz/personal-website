import { recognition } from '../data/content'
import EntryList from './ui/EntryList'
import SectionHeader from './ui/SectionHeader'

const entries = recognition.map((item) => ({ key: item.title, title: item.title, note: item.note, aside: item.org }))

export default function Recognition() {
  return (
    <section className="paper py-28 max-sm:py-20" aria-labelledby="recognition-heading">
      <div className="wrap">
        <SectionHeader label="(05) Recognition" titleId="recognition-heading" title={<>Honors &amp;<br /><em>milestones</em></>} />
        <div className="mt-16"><EntryList entries={entries} highlight /></div>
      </div>
    </section>
  )
}
