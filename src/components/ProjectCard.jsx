import ProjectCover from './ProjectCover'

export default function ProjectCard({ project, index }) {
  const links = [
    project.link && { href: project.link, label: project.linkLabel || 'Live' },
    project.github && { href: project.github, label: 'GitHub' },
  ].filter(Boolean)

  return (
    <article className="group flex h-full w-full flex-col overflow-hidden rounded-[18px] border border-line bg-card transition-colors hover:border-line-strong">
      <div className="relative h-[170px] shrink-0 overflow-hidden border-b border-line">
        <ProjectCover id={project.id} />
        <span aria-hidden="true" className="label-micro absolute left-6 top-5">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="display text-[1.75rem] !leading-none !tracking-[-0.035em]">{project.title}</h3>
        <p className="label-micro mt-4 !text-accent">{project.tag}</p>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-body">{project.desc}</p>
        <p className="mt-4 border-l-2 border-accent pl-4 text-[0.95rem] leading-relaxed">{project.result}</p>
        <div className="mb-8 mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((tech) => <span key={tech} className="chip">{tech}</span>)}
        </div>
        {links.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-2">
            {links.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="btn-outline" aria-label={`${link.label}: ${project.title}`}>
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
