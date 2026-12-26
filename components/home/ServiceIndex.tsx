'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { bespokeCategories, serviceCategories, indexPhotos } from '@/content/home'

type Row = {
  name: string
  path: string
  blurb: string
  /** One of the brand's own drawn icons. The two service pages have theirs drawn in the same hand. */
  icon: string
  /** The two service icons are new drawings with nothing to describe, so they carry no alt text. */
  iconAlt: string
}

const serviceIcons = { wrench: '/images/icons/repairs.svg', gem: '/images/icons/diamond-setting.svg' } as const

const rows: Row[] = [
  ...bespokeCategories.map((c): Row => ({ name: c.name, path: c.path, blurb: c.blurb, icon: c.icon, iconAlt: `${c.name} icon` })),
  ...serviceCategories.map((c): Row => ({ name: c.name, path: c.path, blurb: c.blurb, icon: serviceIcons[c.icon], iconAlt: '' })),
]

/**
 * What do you make? Ten names beside one large real piece. Pointing at a name,
 * or reaching it with the keyboard, changes the piece and its few lines. Each
 * row is one link to that page, as on the live site, and every word is in the
 * server HTML. On phones the same ten rows stand one under the other, each
 * with its piece and all of its words in view.
 */
export default function ServiceIndex() {
  const [active, setActive] = useState(0)

  return (
    <div className="hm-idx">
      {rows.map((row, i) => {
        const photo = indexPhotos[row.path]
        return (
          <Link
            key={row.path}
            href={row.path}
            className="hm-idx__row"
            data-active={i === active}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
          >
            <div className="hm-idx__head">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={row.icon} alt={row.iconAlt} width={28} height={28} className="hm-idx__icon" loading="lazy" />
              <h3 className="hm-idx__name">{row.name}</h3>
            </div>

            <div className="hm-idx__panel">
              {photo ? (
                <>
                  <div className="hm-idx__pic">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      sizes="(min-width: 1024px) 40vw, 80vw"
                      loading="lazy"
                      style={{ objectPosition: photo.focus }}
                    />
                  </div>
                  <div className="hm-idx__cap">
                    <p>{row.blurb}</p>
                    <span className="hm-idx__go">Explore</span>
                  </div>
                </>
              ) : (
                <>
                  {/* No real photo of this service on file yet, so the words stand alone. */}
                  <div className="hm-idx__pic hm-idx__pic--words">
                    <p>{row.blurb}</p>
                  </div>
                  <div className="hm-idx__cap">
                    <span className="hm-idx__go">Explore</span>
                  </div>
                </>
              )}
            </div>
          </Link>
        )
      })}
    </div>
  )
}
