import { hobbies } from '../data/content'
import { hobbyScenes } from '../data/hobbyScenes'
import ProjectScene from './ProjectScene'
import Reveal from './ui/Reveal'
import SectionHeader from './ui/SectionHeader'

export default function OffClock() {
  return (
    <section className="py-28 max-sm:py-20" aria-labelledby="off-clock-heading">
      <div className="wrap">
        <SectionHeader label="(06) Off the clock" titleId="off-clock-heading" title={<>Frames &amp;<br /><em>verses</em></>} sub="Movies, poetry and cutting video. All three cards are playable." />
        <ul className="mt-16 grid grid-cols-3 gap-5 max-lg:grid-cols-1">
          {hobbies.map((hobby, i) => (
            <Reveal key={hobby.id} as="li" delay={0.08 * i} className="overflow-hidden rounded-[18px] border border-line bg-card/80 transition-colors hover:border-line-strong">
              <div className="relative h-[clamp(230px,24vw,370px)] border-b border-line"><ProjectScene draw={hobbyScenes[hobby.id]} /></div>
              <div className="p-6">
                <h3 className="display text-[clamp(2rem,3.7vw,3.7rem)]">{hobby.title}</h3>
                <p className="label-micro mt-4">{hobby.hint}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
