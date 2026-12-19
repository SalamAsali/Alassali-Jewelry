import type { ReactNode } from 'react'
import { nb } from './nb'

type Props = {
  title: ReactNode
  intro?: ReactNode
  eyebrow?: ReactNode
  align?: 'center' | 'left'
  tone?: 'ink' | 'paper'
  as?: 'h2' | 'h3'
  id?: string
  className?: string
  titleClassName?: string
}

/** Diamond ornament drawn from the logo's facet: decoration only, no text. */
export function Ornament({ className = '' }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`inline-flex items-center gap-2 ${className}`}>
      <span className="h-px w-8 bg-current opacity-40" />
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="opacity-90">
        <path d="M6 .8 11.2 6 6 11.2.8 6Z" stroke="currentColor" />
        <path d="M6 3.6 8.4 6 6 8.4 3.6 6Z" fill="currentColor" opacity=".55" />
      </svg>
      <span className="h-px w-8 bg-current opacity-40" />
    </span>
  )
}

export default function SectionHeader({
  title,
  intro,
  eyebrow,
  align = 'center',
  tone = 'paper',
  as: Tag = 'h2',
  id,
  className = '',
  titleClassName = '',
}: Props) {
  const center = align === 'center'
  const accent = tone === 'ink' ? 'text-gold' : 'text-gold-deep'
  const introColor = tone === 'ink' ? 'text-mist-300' : 'text-umber-600'
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      {eyebrow ? (
        <p className={`eyebrow mb-5 ${accent}`}>{eyebrow}</p>
      ) : (
        <Ornament className={`mb-5 ${accent}`} />
      )}
      <Tag id={id} className={`h-section ${tone === 'ink' ? 'text-[#F7F2E8]' : 'text-umber'} ${titleClassName}`}>
        {nb(title)}
      </Tag>
      {intro ? <div className={`lede mt-5 ${introColor} ${center ? 'mx-auto' : ''} max-w-2xl`}>{intro}</div> : null}
    </div>
  )
}
