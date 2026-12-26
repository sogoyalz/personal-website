import { posts, experience } from '../data/content'
import EntryList from './ui/EntryList'
import SectionHeader from './ui/SectionHeader'
import Reveal from './ui/Reveal'

const entries = posts.map((post) => ({
  key: post.id, title: post.title, note: post.tag, body: post.excerpt, aside: `${post.date} · ${post.readTime}`,
}))

export default function BlogTestimonials() {
  return (
    <>
      <section className="py-24">
        <div className="wrap">
          <SectionHeader as="h1" label="Writing" title={<>Articles &amp; <em>notes</em></>} />
          <div className="mt-16"><EntryList entries={entries} /></div>
        </div>
      </section>
      <section className="paper py-28 max-sm:py-20">
        <Reveal as="figure" className="wrap">
          <blockquote className="max-w-[46ch] font-serif text-[clamp(1.6rem,3.2vw,2.9rem)] leading-[1.18] tracking-[-0.015em]">{experience.quote}</blockquote>
          <figcaption className="label-micro mt-10"><span className="text-fg">{experience.name}</span><br />{experience.role}</figcaption>
        </Reveal>
      </section>
    </>
  )
}
