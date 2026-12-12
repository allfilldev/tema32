import Link from 'next/link'
import { Photo } from '@/components/ui/Photo'
import type { Story } from '@/lib/types'
import { formatNumber } from '@/lib/format'
import { cn } from '@/lib/cn'

export type CardSize = 'wide' | 'half' | 'third'

const ratio: Record<CardSize, string> = { wide: 'aspect-[4/5] md:aspect-video', half: 'aspect-[4/5]', third: 'aspect-[4/5] md:aspect-[3/4]' }
const sizes: Record<CardSize, string> = { wide: '(min-width: 768px) 92vw, 100vw', half: '(min-width: 768px) 46vw, 100vw', third: '(min-width: 768px) 30vw, 100vw' }
const title: Record<CardSize, string> = { wide: '[--h3:36px]', half: '[--h3:30px]', third: '[--h3:26px]' }

/** Kartu cerita: sampul, kategori, nama pasangan, lokasi dan jumlah tamu. */
export function StoryCard({ s, size, priority }: { s: Story; size: CardSize; priority?: boolean }) {
  return (
    <Link href={`/real-weddings/${s.slug}`} className="hz flex flex-col gap-3">
      <Photo src={size === 'wide' ? s.cover : s.coverPortrait} alt={s.coverAlt} sizes={sizes[size]} className={ratio[size]} priority={priority} />
      <span className="t-eyebrow mt-2 text-[11px]! text-ink-muted">{s.categoryLabel}</span>
      <h2 className={cn('t-h3', title[size])}>{s.couple}</h2>
      <span className="text-[14px] text-ink-muted">
        {s.location} · {formatNumber(s.guests)} tamu
      </span>
    </Link>
  )
}
