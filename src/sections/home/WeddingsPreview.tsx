import Link from 'next/link'
import { Reveal, RevealText } from '@/components/motion/Reveal'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Photo } from '@/components/ui/Photo'
import { TextLink } from '@/components/ui/TextLink'
import { stories } from '@/content/stories'
import { formatNumber } from '@/lib/format'
import { cn } from '@/lib/cn'

const offsets = ['lg:mt-0', 'lg:mt-14', 'lg:mt-6']

/** 3 kartu cerita featured dengan offset vertikal; di HP menjadi carousel geser (Main section 4). */
export function WeddingsPreview() {
  const featured = stories.filter((s) => s.featured).slice(0, 3)
  return (
    <section data-tone="light" className="section-y bg-mist">
      <div className="wrap pr-0 lg:pr-16">
        <div className="mb-6 flex items-end justify-between gap-8 pr-6 lg:mb-14 lg:pr-0">
          <div className="flex flex-col gap-3.5 lg:gap-5">
            <Eyebrow>Real weddings</Eyebrow>
            <RevealText as="h2" text="Cerita yang pernah kami jaga." className="t-h2" />
          </div>
          <TextLink href="/real-weddings" className="hidden shrink-0 lg:inline-block">
            Lihat semua cerita
          </TextLink>
        </div>
        <ul className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pr-6 lg:grid lg:grid-cols-3 lg:items-start lg:gap-8 lg:overflow-visible lg:pr-0">
          {featured.map((s, n) => (
            <li key={s.slug} className={cn('w-[260px] shrink-0 snap-start sm:w-[300px] lg:w-auto', offsets[n])}>
              <Reveal delay={n * 120}>
                <Link href={`/real-weddings/${s.slug}`} className="hz flex flex-col gap-2.5 lg:gap-3">
                  <Photo src={s.coverPortrait} alt={s.coverAlt} ratio="4 / 5" sizes="(min-width: 1024px) 30vw, 300px" />
                  <span className="t-eyebrow mt-0 text-[10px] text-ink-muted lg:text-[11px]">{s.categoryLabel}</span>
                  <span className="t-h3">{s.couple}</span>
                  <span className="text-[13px] text-ink-muted lg:text-[14px]">
                    {s.location} · {formatNumber(s.guests)} tamu
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
        <TextLink href="/real-weddings" className="mt-6 lg:hidden">
          Lihat semua cerita
        </TextLink>
      </div>
    </section>
  )
}
