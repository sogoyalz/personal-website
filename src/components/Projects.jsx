import { moreProjects, projects } from '../data/content'
import ProjectCard from './ProjectCard'
import Reveal from './ui/Reveal'
import SectionHeader from './ui/SectionHeader'

export default function Projects() {
  return (
    <section className="py-24">
      <div className="wrap">
        <SectionHeader as="h1" label="Work" title={<>Selected <em>projects</em></>} sub="Six projects that build, run, and pass their tests." />
        <div className="mt-16 grid grid-cols-3 gap-5 max-xl:grid-cols-2 max-md:grid-cols-1">
          {projects.map((project, i) => (
            <Reveal key={project.id} className="flex" delay={0.06 * (i % 3)}>
              <ProjectCard project={project} index={i} />
            </Reveal>
          ))}
        </div>

        <h2 className="label-micro mt-20">More projects</h2>
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {moreProjects.map((project) => (
            <li key={project.id} className="flex items-center justify-between gap-x-10 gap-y-4 py-7 max-md:flex-col max-md:items-start">
              <div>
                <h3 className="text-[1.45rem] font-semibold leading-tight tracking-[-0.025em]">{project.title}</h3>
                <p className="mt-2 max-w-[62ch] text-[0.95rem] leading-relaxed text-body">{project.desc}</p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="btn-outline" aria-label={`${project.linkLabel}: ${project.title}`}>{project.linkLabel} <span aria-hidden="true">↗</span></a>}
                <a href={project.github} target="_blank" rel="noreferrer" className="btn-outline" aria-label={`GitHub: ${project.title}`}>GitHub <span aria-hidden="true">↗</span></a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
