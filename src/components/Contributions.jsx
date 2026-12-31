import { FiArrowUpRight, FiGitPullRequest } from 'react-icons/fi'
import github from '../data/github.json'
import SectionHeader from './ui/SectionHeader'

export default function Contributions() {
  return (
    <section className="py-24">
      <div className="wrap">
        <SectionHeader label="Open source" title={<>Merged <em>contributions</em></>}>
          <a href={github.profileUrl} target="_blank" rel="noreferrer" className="btn-outline">More on GitHub <span aria-hidden="true">↗</span></a>
        </SectionHeader>
        <ul className="mt-14 divide-y divide-line border-y border-line">
          {github.contributions.map((pr) => (
            <li key={pr.url}>
              <a href={pr.url} target="_blank" rel="noreferrer" className="group flex items-start gap-4 py-5">
                <FiGitPullRequest className="mt-1 shrink-0 text-accent" />
                <div className="min-w-0">
                  <h3 className="break-words text-[0.95rem] font-medium group-hover:text-accent">{pr.summary}</h3>
                  <p className="mt-1.5 break-words text-[0.85rem] text-muted">{pr.repo}</p>
                </div>
                <FiArrowUpRight className="ml-auto shrink-0" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
