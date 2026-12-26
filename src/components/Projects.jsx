import { projects } from '../data/content'
import ProjectCard from './ProjectCard'
import Reveal from './ui/Reveal'
import SectionHeader from './ui/SectionHeader'

export default function Projects() {
  return (
    <section className="py-24">
      <div className="wrap">
        <SectionHeader as="h1" label="Selected work" title={<>Things <em>I’ve</em> made</>} sub="Engineering projects, product work, and open source." />
        <div className="mt-16 grid grid-cols-3 gap-5 max-xl:grid-cols-2 max-md:grid-cols-1">
          {projects.map((project, i) => (
            <Reveal key={project.id} className="flex" delay={0.06 * (i % 3)}>
              <ProjectCard project={project} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
