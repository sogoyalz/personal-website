import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import { projects } from '../data/content'
import { scenes } from '../data/scenes'
import { glideTo } from '../lib/smoothScroll'
import ProjectCard from './ProjectCard'
import ProjectScene from './ProjectScene'
import SectionHeader from './ui/SectionHeader'

const title = <>Things I’ve <em>built</em></>

// Without motion the same projects are a plain grid.
function StaticWork() {
  return (
    <section className="wrap py-28" aria-labelledby="work-heading">
      <SectionHeader label="(02) Work" titleId="work-heading" title={title} />
      <div className="mt-14 grid grid-cols-3 gap-5 max-xl:grid-cols-2 max-md:grid-cols-1">
        {projects.map((project, i) => <ProjectCard key={project.id} project={project} index={i} />)}
      </div>
    </section>
  )
}

// The section is pinned while scrolling steps through the projects.
function PinnedWork() {
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    setActive(Math.min(projects.length - 1, Math.max(0, Math.floor(value * projects.length))))
  })

  const jump = (index) => {
    const { top, height } = ref.current.getBoundingClientRect()
    glideTo(top + window.scrollY + ((index + 0.5) / projects.length) * (height - window.innerHeight))
  }

  const project = projects[active]

  return (
    <section ref={ref} style={{ height: `${projects.length * 85 + 100}svh` }} aria-labelledby="work-heading">
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden pb-3 pt-20 lg:pb-10 lg:pt-24">
        <div className="wrap flex items-baseline justify-between">
          <h2 id="work-heading" className="label-micro">(02) Selected projects</h2>
          <span className="label-micro tabular-nums" aria-hidden="true">{String(active + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
        </div>

        <div className="wrap mt-4 grid min-h-0 flex-1 gap-x-14 gap-y-4 lg:mt-5 max-lg:grid-rows-[minmax(0,1fr)_auto] lg:grid-cols-[1fr_1.15fr]">
          <div className="relative min-h-0 overflow-hidden rounded-[18px] border border-line bg-card/70 lg:order-2">
            <ProjectScene key={project.id} draw={scenes[project.id]} />
          </div>
          <motion.article key={project.id} initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} className="self-center max-lg:min-h-[225px]">
            <p className="label-micro !text-accent">{project.tag}</p>
            <h3 className="display mt-3 text-[clamp(1.6rem,5vw,4.6rem)] lg:mt-5">{project.title}</h3>
            <p className="mt-3 max-w-[46ch] text-[clamp(0.95rem,1.25vw,1.15rem)] leading-relaxed text-body lg:mt-7">{project.short}</p>
            <p className="mt-3 max-w-[46ch] border-l-2 border-accent pl-4 text-[clamp(0.9rem,1.15vw,1.05rem)] leading-relaxed lg:mt-5 [@media(max-height:720px)]:hidden">{project.result}</p>
            <div className="mt-6 flex flex-wrap gap-1.5 max-lg:hidden">
              {project.tech.map((tech) => <span key={tech} className="chip">{tech}</span>)}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2 lg:mt-8">
              {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="btn-outline">{project.linkLabel || 'Live'} <span aria-hidden="true">↗</span></a>}
              {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="btn-outline">GitHub <span aria-hidden="true">↗</span></a>}
              {project.linkNote && <span className="text-sm text-body lg:ml-2">{project.linkNote}</span>}
            </div>
          </motion.article>
        </div>

        <div className="wrap mt-2 flex items-center gap-6 lg:mt-8">
          <ol className="flex flex-1 gap-2">
            {projects.map((item, i) => (
              <li key={item.id} className="flex-1">
                <button type="button" onClick={() => jump(i)} aria-label={`Show ${item.title}`} aria-current={i === active} className="group block w-full cursor-pointer py-3 text-left">
                  <span className={`block h-0.5 transition-colors duration-300 ${i === active ? 'bg-accent' : 'bg-line-strong group-hover:bg-fg'}`} />
                  <span className={`label-micro mt-2.5 block truncate max-lg:hidden ${i === active ? '!text-fg' : ''}`}>{item.title}</span>
                </button>
              </li>
            ))}
          </ol>
          <Link to="/projects" className="label-micro shrink-0 py-2 hover:!text-fg">Details →</Link>
        </div>
      </div>
    </section>
  )
}

export default function WorkStory() {
  return useReducedMotion() ? <StaticWork /> : <PinnedWork />
}
