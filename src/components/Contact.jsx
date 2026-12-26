import { socials, email, phone, location } from '../data/content'
import Reveal from './ui/Reveal'

export default function Contact({ as: Tag = 'h2', label = 'Contact' }) {
  return (
    <section data-field="spiral" className="flex min-h-svh items-center py-28">
      <Reveal className="wrap" y={30} duration={0.7}>
        <span className="label-micro">{label}</span>
        <Tag className="display mt-8 text-[clamp(2.3rem,12vw,10rem)]">
          Let’s build<br />something<br /><em className="text-accent">curious.</em>
        </Tag>
        <div className="mt-16 flex flex-wrap items-end justify-between gap-x-12 gap-y-10">
          <div>
            <a href={`mailto:${email}`} className="border-b border-line-strong pb-2 text-[clamp(1.1rem,2.6vw,2.1rem)] tracking-[-0.03em] transition-colors hover:border-accent hover:text-accent">
              {email} <span aria-hidden="true">↗</span>
            </a>
            <p className="label-micro mt-7">
              <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="hover:text-fg">{phone}</a> · {location}
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-7">
            {socials.map((social) => (
              <li key={social.id}><a href={social.href} target="_blank" rel="noreferrer" className="label-micro inline-block py-2 !text-fg hover:!text-accent">{social.label}</a></li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  )
}
