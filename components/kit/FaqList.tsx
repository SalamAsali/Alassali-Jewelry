import { nb } from './nb'

type Item = { q: string; a: string; id?: string }

/**
 * FAQ built on native <details>: every answer is in the server HTML (so the
 * FAQPage schema always matches visible content), it works without JS, and
 * the browser's find-in-page opens the matching answer.
 */
export default function FaqList({
  items,
  tone = 'paper',
  questionAs: Q = 'h3',
  className = '',
}: {
  items: Item[]
  tone?: 'ink' | 'paper'
  questionAs?: 'h3' | 'h4' | 'span'
  className?: string
}) {
  const ink = tone === 'ink'
  return (
    <div className={`divide-y ${ink ? 'divide-white/10 border-y border-white/10' : 'divide-paper-300 border-y border-paper-300'} ${className}`}>
      {items.map((item, i) => (
        <details key={item.id ?? i} className="group" id={item.id}>
          <summary
            className={`flex cursor-pointer items-start justify-between gap-6 py-5 outline-none transition-colors sm:py-6 ${
              ink ? 'hover:text-gold-light' : 'hover:text-gold-deep'
            }`}
          >
            <Q
              className={`font-heading text-[1.2rem] leading-snug sm:text-[1.35rem] ${
                ink ? 'text-[#F7F2E8]' : 'text-umber'
              } group-hover:text-inherit`}
            >
              {nb(item.q)}
            </Q>
            <span
              aria-hidden="true"
              className={`relative mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 group-open:rotate-45 ${
                ink ? 'border-gold/40 text-gold' : 'border-gold-deep/40 text-gold-deep'
              } group-open:bg-gold group-open:text-ink group-open:border-gold`}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </span>
          </summary>
          <div className={`max-w-3xl pb-6 pr-10 text-[0.97rem] leading-relaxed ${ink ? 'text-mist-300' : 'text-umber-600'} whitespace-pre-line`}>
            {item.a}
          </div>
        </details>
      ))}
    </div>
  )
}
