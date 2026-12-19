import type { CSSProperties } from 'react'

/**
 * Tile for a category that has no portfolio photo yet (earrings, today): the
 * category's own line icon drawn in gold inside a ring. The icon file is used
 * as a mask so it can take the palette colour on light and dark tiles alike.
 * Decorative only; it adds no text.
 */
export default function CategoryGlyph({
  icon,
  tone = 'paper',
  className = '',
}: {
  icon: string
  tone?: 'ink' | 'paper'
  className?: string
}) {
  const mask: CSSProperties = {
    backgroundColor: tone === 'ink' ? '#E2C68D' : '#6E5321',
    WebkitMaskImage: `url(${icon})`,
    maskImage: `url(${icon})`,
    WebkitMaskSize: 'contain',
    maskSize: 'contain',
    WebkitMaskRepeat: 'no-repeat',
    maskRepeat: 'no-repeat',
    WebkitMaskPosition: 'center',
    maskPosition: 'center',
  }
  return (
    <div
      aria-hidden="true"
      className={`lattice flex h-full w-full items-center justify-center ${tone === 'ink' ? 'bg-ink-700' : 'bg-paper-200'} ${className}`}
    >
      <span
        className={`flex aspect-square w-[52%] max-w-[9.5rem] items-center justify-center rounded-full border ${
          tone === 'ink' ? 'border-gold/35 bg-ink/40' : 'border-gold-deep/25 bg-paper-50'
        }`}
      >
        <span className="block h-[56%] w-[56%]" style={mask} />
      </span>
    </div>
  )
}
