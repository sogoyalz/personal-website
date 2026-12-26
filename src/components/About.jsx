import { about } from '../data/content'
import SectionHeader from './ui/SectionHeader'
import Reveal from './ui/Reveal'
import { Critter } from './LittleFriends'

const toolsets = [
  { label: 'Engineering', tools: about.devTools },
  { label: 'Design & creative', tools: about.creativeTools },
]

export default function About() {
  return (
    <section className="py-24">
      <div className="wrap">
        <SectionHeader as="h1" label="About" title={<>Usually <em>curious</em></>} />

        <div className="mt-20 grid grid-cols-[1fr_1.7fr] items-start gap-16 max-lg:grid-cols-1">
          <Reveal className="relative w-full max-w-[420px]">
            <div className="aspect-[4/5] overflow-hidden rounded-[18px] border border-line">
              <img
                src={`${import.meta.env.BASE_URL}images/sourav.png`}
                alt="Sourav Goyal"
                className="h-full w-full object-cover object-top grayscale transition-all duration-500 hover:grayscale-0"
              />
            </div>
            <div className="paper portrait-cat !rounded-2xl p-2" aria-hidden="true"><Critter kind="cat" /></div>
          </Reveal>

          <div>
            {about.bio.map((paragraph, i) => (
              <Reveal
                key={i}
                as="p"
                className={i === 0
                  ? 'text-[clamp(1.35rem,2.1vw,1.9rem)] font-medium leading-[1.3] tracking-[-0.025em]'
                  : 'mt-7 max-w-[62ch] text-[1.02rem] leading-[1.75] text-body'}
              >
                {paragraph}
              </Reveal>
            ))}
            <div className="mt-12 grid grid-cols-2 gap-10 max-sm:grid-cols-1">
              {toolsets.map((set) => (
                <div key={set.label}>
                  <h2 className="label-micro">{set.label}</h2>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {set.tools.map((tool) => <span key={tool} className="chip">{tool}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <dl className="mt-24 grid grid-cols-4 border-y border-line max-lg:grid-cols-2">
          {about.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end gap-4 py-9 pr-6">
              <dt className="label-micro">{stat.label}</dt>
              <dd className="display text-[clamp(2.8rem,6vw,5.4rem)] tabular-nums">{stat.value}</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-9 grid grid-cols-4 gap-x-6 gap-y-8 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {about.facts.map((fact) => (
            <li key={fact.title}>
              <p className="serif-note">{fact.title}</p>
              <p className="mt-2 text-[0.9rem] text-body">{fact.sub}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
