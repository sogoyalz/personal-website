import { skillsBento } from '../data/content'
import Reveal from './ui/Reveal'
import SectionHeader from './ui/SectionHeader'

export default function SkillsBento({ as, label = 'Expertise' }) {
  return (
    <section className="py-28 max-sm:py-20">
      <div className="wrap">
        <SectionHeader as={as} label={label} title={<>Technical <em>skills</em></>} sub="From C++ systems and full-stack web apps to browser extensions and open source." />
        <div className="mt-16 grid grid-cols-2 gap-x-12 border-b border-line max-md:grid-cols-1">
          {skillsBento.map((skill, i) => (
            <Reveal key={skill.title} className="border-t border-line py-8" delay={0.06 * (i % 2)}>
              <h3 className="text-[1.45rem] font-semibold leading-tight tracking-[-0.025em]">{skill.title}</h3>
              <p className="mt-3 max-w-[52ch] text-[0.95rem] leading-relaxed text-body">{skill.desc}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {skill.chips.map((chip) => <span key={chip} className="chip">{chip}</span>)}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
