import Link from 'next/link'
import { Photo } from '@/components/ui/Photo'
import { getStoryNeighbours } from '@/content/stories'
import { cn } from '@/lib/cn'

/** Cerita sebelumnya dan berikutnya, berputar dari urutan di stories.ts. */
export function StoryNav({ slug }: { slug: string }) {
  const { prev, next } = getStoryNeighbours(slug)
  const items = [
    { s: prev, label: 'Cerita sebelumnya', side: 'prev' as const },
    { s: next, label: 'Cerita berikutnya', side: 'next' as const },
  ]
  return (
    <nav aria-label="Cerita lain" data-tone="light" className="border-t border-line bg-white">
      <ul className="grid md:grid-cols-2">
        {items.map(({ s, label, side }) => (
          <li key={side} className={cn(side === 'prev' ? 'border-b border-line md:border-r md:border-b-0' : '')}>
            <Link
              href={`/real-weddings/${s.slug}`}
              rel={side}
              className={cn(
                'hz grid items-center gap-5 px-6 py-8 lg:gap-8 lg:py-14',
                side === 'prev' ? 'grid-cols-[96px_1fr] lg:grid-cols-[200px_1fr] lg:pr-12 lg:pl-16' : 'grid-cols-[1fr_96px] text-right lg:grid-cols-[1fr_200px] lg:pr-16 lg:pl-12',
              )}
            >
              <Photo src={s.coverPortrait} alt="" ratio="4 / 5" sizes="200px" className={side === 'next' ? 'order-last' : ''} />
              <span className="flex flex-col gap-2 lg:gap-2.5">
                <span className="t-eyebrow text-[11px]! text-ink-muted">{label}</span>
                <span className="font-display text-[24px] lg:text-[32px]">{s.couple}</span>
                <span className="text-[13px] text-ink-muted lg:text-[14px]">{s.location}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
