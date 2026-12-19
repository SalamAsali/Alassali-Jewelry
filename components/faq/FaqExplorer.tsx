'use client'

import { useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import type { FaqAccordionCategory } from './FaqAccordion'
import { nb } from '@/components/kit/nb'

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

/**
 * FAQ page body: category links and a live search over every question and
 * answer. All answers are rendered into the HTML (native <details>), so they
 * match the FAQPage schema and are readable without opening anything; search
 * only hides non-matching rows in the browser.
 */
export default function FaqExplorer({ data }: { data: FaqAccordionCategory[] }) {
  const [q, setQ] = useState('')
  const needle = q.trim().toLowerCase()

  const matches = useMemo(() => {
    if (!needle) return null
    const m = new Set<string>()
    for (const cat of data) for (const it of cat.questions) {
      if (`${it.question} ${it.answer}`.toLowerCase().includes(needle)) m.add(it.id)
    }
    return m
  }, [data, needle])

  const total = data.reduce((n, c) => n + c.questions.length, 0)

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
      <aside className="min-w-0 lg:col-span-4">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+40px)]">
          <label htmlFor="faq-search" className="sr-only">Search the FAQ</label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-5 top-1/2 h-4 w-4 -translate-y-1/2 text-umber-500" aria-hidden="true" />
            <input
              id="faq-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search questions"
              className="min-h-[52px] w-full rounded-full border border-paper-300 bg-paper-50 pl-12 pr-12 text-[15px] text-umber outline-none transition-colors placeholder:text-umber-500 focus:border-gold-deep"
            />
            {q && (
              <button type="button" onClick={() => setQ('')} aria-label="Clear search" className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-umber-500 hover:bg-paper-200">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <p className="mt-3 min-h-[1.25rem] pl-2 text-xs text-umber-500" aria-live="polite">
            {matches ? `${matches.size} of ${total} questions match` : ''}
          </p>

          <nav aria-label="FAQ categories" className="mt-4">
            <ul className="scrollbar-hide -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
              {data.map((cat) => {
                const n = matches ? cat.questions.filter((x) => matches.has(x.id)).length : cat.questions.length
                return (
                  <li key={cat.category} className="shrink-0">
                    <a
                      href={`#${slug(cat.category)}`}
                      className={`flex items-center justify-between gap-6 whitespace-nowrap rounded-full border px-4 py-2.5 text-sm transition-colors lg:rounded-2xl lg:border-transparent lg:px-5 lg:py-3 ${
                        n === 0 ? 'border-paper-300 text-umber-500/60' : 'border-paper-300 text-umber-700 hover:border-gold/50 hover:bg-paper-50 hover:text-umber'
                      }`}
                    >
                      <span className="font-medium">{cat.category}</span>
                      <span aria-hidden="true" data-n={n} className="text-xs text-umber-500 before:content-[attr(data-n)]" />
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>
        </div>
      </aside>

      <div className="min-w-0 space-y-14 lg:col-span-8">
        {data.map((category) => {
          const visible = matches ? category.questions.filter((x) => matches.has(x.id)) : category.questions
          return (
            <section
              key={category.category}
              id={slug(category.category)}
              className={`scroll-mt-2 ${visible.length === 0 ? 'hidden' : ''}`}
            >
              <h2 className="mb-4 font-heading text-4xl text-umber">{category.category}</h2>
              <div className="divide-y divide-paper-300 border-y border-paper-300">
                {category.questions.map((faq) => (
                  <details
                    key={faq.id}
                    className={`group ${matches && !matches.has(faq.id) ? 'hidden' : ''}`}
                    open={matches ? matches.has(faq.id) : undefined}
                  >
                    <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 outline-none transition-colors hover:text-gold-deep">
                      <span className="font-heading text-[1.25rem] leading-snug text-umber group-hover:text-inherit sm:text-[1.35rem]">{nb(faq.question)}</span>
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold-deep/40 text-gold-deep transition-all duration-300 group-open:rotate-45 group-open:border-gold group-open:bg-gold group-open:text-ink"
                      >
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </span>
                    </summary>
                    <div className="max-w-3xl whitespace-pre-line pb-6 pr-10 leading-relaxed text-umber-600">{faq.answer}</div>
                  </details>
                ))}
              </div>
            </section>
          )
        })}
        {matches && matches.size === 0 && (
          <p className="rounded-3xl border border-paper-300 bg-paper-50 p-8 text-center text-umber-600">
            No questions match “{q}”. Try another word, or call us at (647) 562-4340.
          </p>
        )}
      </div>
    </div>
  )
}
