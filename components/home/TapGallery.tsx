'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Lightbox, { type LightboxHandle, type LightboxItem } from '@/components/ui/Lightbox'

export type TapItem = LightboxItem & {
  /** Where the piece sits in the picture, as a CSS object-position. */
  focus?: string
}

type Props = {
  items: TapItem[]
  className?: string
  sizes: string
}

/** A set of real pictures. Tapping one opens it full screen. No "View" button. */
export default function TapGallery({ items, className, sizes }: Props) {
  const lightbox = useRef<LightboxHandle>(null)

  return (
    <>
      <ul className={className}>
        {items.map((item, i) => (
          <li key={item.src}>
            <button type="button" onClick={() => lightbox.current?.open(i)}>
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes={sizes}
                loading="lazy"
                style={{ objectPosition: item.focus }}
              />
              <span className="sr-only"> Opens full screen.</span>
            </button>
          </li>
        ))}
      </ul>
      <Lightbox ref={lightbox} items={items} />
    </>
  )
}
