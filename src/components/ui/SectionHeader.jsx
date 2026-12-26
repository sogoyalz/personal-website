import Reveal from './Reveal'

// Section heading: mono label in the margin, oversized title, optional aside.
// Wrap a word of `title` in <em> to set it in the serif italic.
export default function SectionHeader({ as: Tag = 'h2', label, title, titleId, sub, children }) {
  return (
    <div className="grid grid-cols-[1fr_3fr] gap-x-8 gap-y-6 max-lg:grid-cols-1">
      <span className="label-micro lg:pt-3">{label}</span>
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
        <Tag id={titleId} className="display -my-[0.14em] overflow-hidden py-[0.14em] text-[clamp(2.7rem,7.2vw,6.8rem)]">
          <Reveal as="span" y="70%" duration={0.9} className="block">{title}</Reveal>
        </Tag>
        {sub && <p className="max-w-[340px] text-[0.95rem] leading-relaxed text-body">{sub}</p>}
        {children}
      </div>
    </div>
  )
}
