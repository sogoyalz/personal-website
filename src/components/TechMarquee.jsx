import { techMarquee } from '../data/content'

// Two copies of the list; the animation slides -50% for a seamless loop.
export default function TechMarquee() {
  return (
    <section aria-label="Toolbox" className="overflow-hidden border-y border-line py-7">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
            {techMarquee.map((tool, i) => (
              <li key={tool} className="display flex items-center whitespace-nowrap text-[clamp(1.8rem,4vw,3.4rem)] !leading-none">
                {i % 2 ? <em>{tool}</em> : tool}
                <span aria-hidden="true" className="mx-8 h-2 w-2 rounded-full bg-accent" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  )
}
