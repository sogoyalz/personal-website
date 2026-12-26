import { posts } from '../data/content'
import EntryList from './ui/EntryList'
import SectionHeader from './ui/SectionHeader'

const entries = posts.map((post) => ({
  key: post.id, title: post.title, note: post.tag, body: post.excerpt, aside: `${post.date} · ${post.readTime}`,
}))

export default function BlogTestimonials() {
  return (
    <section className="py-24">
      <div className="wrap">
        <SectionHeader as="h1" label="Writing" title={<>Articles &amp; <em>notes</em></>} />
        <div className="mt-16"><EntryList entries={entries} /></div>
      </div>
    </section>
  )
}
