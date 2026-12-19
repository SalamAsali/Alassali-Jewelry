import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Ornament } from './SectionHeader'
import { nb } from './nb'

/**
 * Closing call-to-action band. Dark, centred, one primary action; the
 * optional `children` slot carries related links or contact details.
 */
export default function CtaBand({
  title,
  body,
  cta,
  href,
  children,
  as: Tag = 'h2',
}: {
  title: ReactNode
  body?: ReactNode
  cta: ReactNode
  href: string
  children?: ReactNode
  as?: 'h2' | 'h3'
}) {
  return (
    <section className="surface-ink grain relative overflow-hidden">
      <div aria-hidden="true" className="lattice pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(60%_70%_at_50%_50%,black,transparent)]" />
      <div className="wrap relative py-20 text-center sm:py-28">
        <Ornament className="mb-6 text-gold" />
        <Tag className="mx-auto max-w-3xl font-heading text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">{nb(title)}</Tag>
        {body ? <p className="mx-auto mt-6 max-w-2xl text-base text-mist-300 sm:text-lg">{body}</p> : null}
        <div className="mt-10">
          <Link href={href} className="btn-gold">
            {cta}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        {children}
      </div>
    </section>
  )
}
