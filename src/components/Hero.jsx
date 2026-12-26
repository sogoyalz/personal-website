import { Link } from 'react-router-dom'
import { hero, heroFacts } from '../data/content'

const lines = hero.titleAccent.split(' ')

export default function Hero() {
  return (
    <section className="relative flex min-h-svh flex-col justify-between pb-10 pt-28">
      <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-2">
        <span className="label-micro">{hero.titleRest}</span>
        <span className="label-micro inline-flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-dot" />
          Lubbock, Texas
        </span>
      </div>

      <h1 aria-label={hero.titleAccent} className="display px-4 py-12 text-center text-[clamp(3rem,19vw,19rem)] !leading-[0.84] !tracking-[-0.055em]">
        {lines.map((line, row) => (
          <span key={line} aria-hidden="true" className="hero-line">
            {[...line].map((letter, i) => (
              <span key={i} className="hero-letter" style={{ animationDelay: `${0.12 * row + 0.05 * i}s` }}>{letter}</span>
            ))}
          </span>
        ))}
      </h1>

      <div className="wrap flex flex-wrap items-end justify-between gap-8">
        <dl className="flex flex-wrap gap-x-14 gap-y-5">
          {heroFacts.map((fact) => (
            <div key={fact.label}>
              <dt className="label-micro">{fact.label}</dt>
              <dd className="label-micro mt-1 !text-fg">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap gap-2">
          <Link to="/projects" className="btn-outline">View work</Link>
          <Link to="/contact" className="btn-outline">Get in touch</Link>
        </div>
      </div>
    </section>
  )
}
