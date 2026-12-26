import Reveal from './Reveal'

// Ruled list used for experience, education and recognition.
// Each entry: { key, title, note, body, tags, aside }
export default function EntryList({ entries }) {
  const columns = entries.some((entry) => entry.body)
    ? 'lg:grid-cols-[3rem_1.7fr_1fr_1.4fr_8.5rem]'
    : 'lg:grid-cols-[3rem_1.7fr_1.6fr_12rem]'

  return (
    <ol className="border-b border-line">
      {entries.map((entry, index) => (
        <Reveal
          as="li"
          key={entry.key}
          className={`grid grid-cols-[2.25rem_1fr] gap-x-6 gap-y-3 border-t border-line py-9 ${columns}`}
        >
          <span aria-hidden="true" className="label-micro pt-1.5">{String(index + 1).padStart(2, '0')}</span>
          <h3 className="display min-w-0 text-[clamp(1.4rem,2.2vw,2.3rem)] [overflow-wrap:anywhere] !leading-[0.98] !tracking-[-0.035em]">{entry.title}</h3>
          <p className="serif-note text-fg max-lg:col-start-2">{entry.note}</p>
          {entry.body && <div className="max-lg:col-start-2">
            <p className="text-[0.92rem] leading-relaxed text-body">{entry.body}</p>
            {entry.tags && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {entry.tags.map((tag) => <span key={tag} className="chip">{tag}</span>)}
              </div>
            )}
          </div>}
          <p className="label-micro lg:pt-1.5 lg:text-right max-lg:col-start-2">{entry.aside}</p>
        </Reveal>
      ))}
    </ol>
  )
}
