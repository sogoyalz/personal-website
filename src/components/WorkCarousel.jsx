import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import { projects } from '../data/content'
import ProjectCard from './ProjectCard'
import SectionHeader from './ui/SectionHeader'

const shown = projects.slice(0, 6)

export default function WorkCarousel() {
  const trackRef = useRef(null)
  const [edge, setEdge] = useState('start')

  const onScroll = () => {
    const { scrollLeft, scrollWidth, clientWidth } = trackRef.current
    setEdge(scrollLeft < 8 ? 'start' : scrollLeft + clientWidth > scrollWidth - 8 ? 'end' : 'middle')
  }
  const step = (direction) => {
    const track = trackRef.current
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollBy({ left: direction * (track.firstElementChild.offsetWidth + 20), behavior: smooth ? 'smooth' : 'auto' })
  }

  return (
    <section className="py-28 max-sm:py-20" aria-labelledby="work-heading">
      <div className="wrap">
        <SectionHeader label="(02) Selected work" titleId="work-heading" title={<>Things <em>I’ve</em> made</>}>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => step(-1)} disabled={edge === 'start'} aria-label="Previous project" className="btn-outline !w-12 !px-0"><FiArrowLeft size={16} /></button>
            <button type="button" onClick={() => step(1)} disabled={edge === 'end'} aria-label="Next project" className="btn-outline !w-12 !px-0"><FiArrowRight size={16} /></button>
          </div>
        </SectionHeader>
      </div>
      <div
        ref={trackRef}
        onScroll={onScroll}
        role="region"
        aria-label="Projects"
        tabIndex={0}
        className="work-track mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[max(clamp(1.25rem,4vw,3.5rem),calc((100vw-1560px)/2+3.5rem))] scroll-px-[max(clamp(1.25rem,4vw,3.5rem),calc((100vw-1560px)/2+3.5rem))]"
      >
        {shown.map((project, index) => (
          <div key={project.id} className="flex w-[min(400px,82vw)] shrink-0 snap-start">
            <ProjectCard project={project} index={index} />
          </div>
        ))}
      </div>
      <div className="wrap mt-10"><Link to="/projects" className="btn-outline">All {projects.length} projects →</Link></div>
    </section>
  )
}
