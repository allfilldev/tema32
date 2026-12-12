import Link from 'next/link'
import { RevealText } from '@/components/motion/Reveal'
import { Photo } from '@/components/ui/Photo'
import type { Story } from '@/lib/types'
import { formatNumber } from '@/lib/format'
import { cn } from '@/lib/cn'

export function StoryHero({ s }: { s: Story }) {
  const meta = [s.location, `${formatNumber(s.guests)} tamu`, s.concept, String(s.year)]
  return (
    <section data-tone="dark" data-overlay="" className="on-dark relative h-[max(620px,90svh)] overflow-clip bg-plum-900 text-on-plum lg:h-[820px]">
      <Photo src={s.cover} alt={s.coverAlt} sizes="100vw" tone="dark" cover priority imgClassName="load-zoom" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgba(43,26,38,0.92)_0%,rgba(43,26,38,0.4)_45%,rgba(43,26,38,0.1)_100%)]" />
      <div className="wrap absolute inset-x-0 bottom-24 flex flex-col gap-4 lg:bottom-20 lg:gap-[22px]">
        <nav aria-label="Breadcrumb" className="load-up text-[13px] tracking-[0.12em] text-on-plum-muted">
          <Link href="/real-weddings" className="hover:text-on-plum">
            Real Weddings
          </Link>{' '}
          / <span aria-current="page">{s.categoryLabel}</span>
        </nav>
        <RevealText as="h1" onLoad delay={150} text={s.couple} className="t-display-page [--display:104px]" />
        <ul className="load-up flex flex-wrap gap-y-2 border-t border-champagne/50 pt-4 text-[13px] tracking-[0.08em] text-on-plum-soft lg:pt-[22px] lg:text-[14px]" style={{ ['--d' as string]: '450ms' }}>
          {meta.map((m, i) => (
            <li key={m} className={cn('pr-4 lg:pr-7', i > 0 && 'border-l border-champagne/50 pl-4 lg:pl-7')}>
              {m}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
