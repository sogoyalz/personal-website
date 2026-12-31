import { availability, socials, email, location } from '../data/content'
import Reveal from './ui/Reveal'
import ResumeLink from './ui/ResumeLink'
import RiseText from './ui/RiseText'

export default function Contact({ as: Tag = 'h2', label = 'Contact' }) {
  return (
    <section data-field="spiral" className="flex min-h-svh items-center py-28">
      <div className="wrap">
        <span className="label-micro">{label}</span>
        <Tag className="display mt-8 text-[clamp(2.3rem,12vw,10rem)]">
          <RiseText>Let’s work<br /><em className="text-accent">together.</em></RiseText>
        </Tag>
        <p className="mt-9 max-w-[46ch] text-[1.05rem] leading-relaxed text-body">{availability}</p>
        <Reveal delay={0.15} className="mt-14 flex flex-wrap items-end justify-between gap-x-12 gap-y-10">
          <div>
            <a href={`mailto:${email}`} className="border-b border-line-strong pb-2 text-[clamp(1.1rem,2.6vw,2.1rem)] tracking-[-0.03em] transition-colors hover:border-accent hover:text-accent">
              {email} <span aria-hidden="true">↗</span>
            </a>
            <p className="label-micro mt-7">{location}</p>
            <div className="mt-7"><ResumeLink /></div>
          </div>
          <ul className="flex flex-wrap gap-x-7">
            {socials.map((social) => (
              <li key={social.id}><a href={social.href} target="_blank" rel="noreferrer" className="label-micro inline-block py-2 !text-fg hover:!text-accent">{social.label}</a></li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
