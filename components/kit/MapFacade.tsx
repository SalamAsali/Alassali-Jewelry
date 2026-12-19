'use client'

import { useState } from 'react'
import { MapPin, Navigation } from 'lucide-react'

/**
 * Google Maps embed behind a click. A live map iframe costs ~500 KB and a
 * dozen requests; this shows a drawn placeholder with the address and loads
 * the real map only when asked.
 */
export default function MapFacade({
  embedUrl,
  directionsUrl,
  title,
  address,
  tone = 'paper',
  className = '',
}: {
  embedUrl: string
  /** Omit when the surrounding card already has its own directions link. */
  directionsUrl?: string
  title: string
  address: string
  tone?: 'ink' | 'paper'
  className?: string
}) {
  const [live, setLive] = useState(false)
  const ink = tone === 'ink'
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {live ? (
        <iframe
          src={embedUrl}
          className="absolute inset-0 h-full w-full border-0"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={title}
        />
      ) : (
        <div className={`absolute inset-0 ${ink ? 'bg-ink-700' : 'bg-paper-200'}`}>
          {/* Drawn street grid, purely decorative */}
          <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <g stroke={ink ? 'rgba(255,255,255,0.07)' : 'rgba(27,24,21,0.08)'} strokeWidth="10" fill="none">
              <path d="M-20 70 L420 40" />
              <path d="M-20 190 L420 230" />
              <path d="M90 -20 L130 320" />
              <path d="M280 -20 L250 320" />
            </g>
            <g stroke={ink ? 'rgba(255,255,255,0.04)' : 'rgba(27,24,21,0.05)'} strokeWidth="4" fill="none">
              <path d="M-20 130 L420 125" />
              <path d="M190 -20 L200 320" />
              <path d="M340 -20 L360 320" />
              <path d="M30 -20 L10 320" />
            </g>
          </svg>
          <div className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-full">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold text-ink shadow-[0_12px_30px_-8px_rgba(201,164,94,0.8)]">
              <MapPin className="h-6 w-6" aria-hidden="true" />
            </span>
            <span className="mx-auto mt-1 block h-2 w-2 rotate-45 bg-gold" aria-hidden="true" />
          </div>
          <div className="absolute inset-x-4 bottom-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <span className={`rounded-full px-4 py-2 text-xs font-medium ${ink ? 'bg-ink/80 text-mist' : 'bg-paper-50/90 text-umber'}`}>{address}</span>
            <span className="flex gap-2">
              <button
                type="button"
                onClick={() => setLive(true)}
                className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] ${ink ? 'bg-white/10 text-mist hover:bg-white/20' : 'bg-ink text-mist hover:bg-ink-600'}`}
              >
                Show map
              </button>
              {directionsUrl ? (
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink hover:bg-gold-light"
                >
                  <Navigation className="h-3.5 w-3.5" aria-hidden="true" /> Get Directions
                </a>
              ) : null}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
