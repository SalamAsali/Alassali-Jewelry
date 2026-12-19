import Link from 'next/link'
import { ArrowRight, ChevronRight } from 'lucide-react'
import SanityPicture from '@/components/kit/SanityPicture'
import { DiamondLines } from '@/components/home/HomeHero'
import type { WorkPhoto } from '@/lib/work'

export default function ServiceHero({
  h1,
  sub,
  designLabel,
  designHref,
  workHref,
  crumbName,
  photos,
  icon,
}: {
  h1: string
  sub: string
  designLabel: string
  designHref: string
  workHref: string
  crumbName: string
  photos: WorkPhoto[]
  icon: string
}) {
  const [a, b, c] = photos
  const frame = 'overflow-hidden rounded-[24px] border border-gold/25 bg-ink-800 p-1.5 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)]'
  return (
    <section className="surface-ink grain relative overflow-hidden">
      <DiamondLines className="pointer-events-none absolute -left-40 -top-24 h-[560px] w-[560px] text-gold/[0.08]" />
      <div className="wrap relative grid items-center gap-12 py-14 sm:py-20 lg:min-h-[calc(88svh-68px)] lg:grid-cols-12 lg:py-16">
        <div className="relative z-10 lg:col-span-7">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-mist-400">
              <li>
                <Link href="/" className="transition-colors hover:text-gold-light">Home</Link>
              </li>
              <li aria-hidden="true"><ChevronRight className="h-3 w-3" /></li>
              <li aria-current="page" className="text-mist-200">{crumbName}</li>
            </ol>
          </nav>
          <h1 className="font-heading text-[2.9rem] leading-[1.02] text-[#F7F2E8] sm:text-6xl lg:text-[4.6rem]">{h1}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist-300 sm:text-xl">{sub}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href={designHref} className="btn-gold">
              {designLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href={workHref} className="btn-ghost-light">
              View Our Work
            </Link>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          {a ? (
            <div className="relative mx-auto grid max-w-[520px] grid-cols-5 grid-rows-6 gap-3 sm:gap-4" style={{ aspectRatio: '5 / 5.4' }}>
              <div className={`${frame} col-span-3 row-span-6`}>
                <SanityPicture
                  src={a.src}
                  alt={a.name}
                  priority
                  sizes="(min-width: 1024px) 300px, 58vw"
                  className="h-full w-full rounded-[18px] object-cover"
                />
              </div>
              {b ? (
                <div className={`${frame} col-span-2 row-span-3`}>
                  <SanityPicture src={b.src} alt={b.name} sizes="(min-width: 1024px) 200px, 38vw" className="h-full w-full rounded-[18px] object-cover" />
                </div>
              ) : null}
              {c ? (
                <div className={`${frame} col-span-2 row-span-3`}>
                  <SanityPicture src={c.src} alt={c.name} sizes="(min-width: 1024px) 200px, 38vw" className="h-full w-full rounded-[18px] object-cover" />
                </div>
              ) : null}
            </div>
          ) : (
            <div className="relative mx-auto flex aspect-square max-w-[420px] items-center justify-center">
              <DiamondLines className="absolute inset-0 h-full w-full text-gold/25" />
              <span className="flex h-40 w-40 items-center justify-center rounded-full bg-paper shadow-[0_30px_80px_-30px_rgba(201,164,94,0.6)] ring-1 ring-gold/40">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={icon} alt="" width={88} height={88} className="h-20 w-20 object-contain" />
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
