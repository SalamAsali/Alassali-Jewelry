import { Fragment, type ReactNode } from 'react'

/**
 * Keeps "Al-Asali" on one line.
 *
 * A browser may wrap after a hyphen, which left "Al-" stranded at the end of a
 * line in headings. The words are untouched: the name is only wrapped in a
 * no-wrap span, so the page text and what a crawler reads stay identical.
 * Anything that is not a plain string is returned as it came.
 */
export function nb(text: ReactNode): ReactNode {
  if (typeof text !== 'string' || !text.includes('Al-Asali')) return text
  return text.split(/(Al-Asali)/g).map((part, i) =>
    part === 'Al-Asali' ? (
      <span key={i} className="whitespace-nowrap">
        Al-Asali
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  )
}
