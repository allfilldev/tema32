'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { Reveal } from '@/components/motion/Reveal'
import { stories, storyCategories } from '@/content/stories'
import type { StoryCategory } from '@/lib/types'
import { cn } from '@/lib/cn'
import { StoryCard, type CardSize } from './StoryCard'

type Filter = 'semua' | StoryCategory
const isFilter = (v: string | null): v is Filter => !!v && storyCategories.some((c) => c.id === v)

/** Pola grid 6 kolom: kartu 1 lebar penuh 16:9, 2 kartu setengah 4:5, lalu 3 kartu sepertiga 3:4 (PRD 7.3). */
function sizeAt(i: number): CardSize {
  const k = i % 6
  return k === 0 ? 'wide' : k <= 2 ? 'half' : 'third'
}
const span: Record<CardSize, string> = { wide: 'md:col-span-6', half: 'md:col-span-3', third: 'md:col-span-2' }

export function WeddingsGrid() {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const raw = params.get('kategori')
  const active: Filter = isFilter(raw) ? raw : 'semua'
  const pick = (id: Filter) => router.replace(`${pathname}${id === 'semua' ? '' : `?kategori=${id}`}`, { scroll: false })
  return <WeddingsGridView active={active} onPick={pick} />
}

/** Tampilan grid tanpa hook, juga dipakai sebagai fallback statis (semua cerita) sebelum query terbaca. */
export function WeddingsGridView({ active, onPick }: { active: Filter; onPick?: (id: Filter) => void }) {
  const list = active === 'semua' ? stories : stories.filter((s) => s.category === active)
  return (
    <>
      <div role="group" aria-label="Saring cerita" className="no-scrollbar -mx-6 mb-8 flex gap-6 overflow-x-auto border-b border-line px-6 pb-3 lg:mx-0 lg:mb-12 lg:gap-8 lg:px-0 lg:pb-5">
        {storyCategories.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={active === c.id}
            onClick={() => onPick?.(c.id)}
            className={cn(
              't-btn min-h-11 shrink-0 border-b py-2 transition-colors',
              active === c.id ? 'border-plum-900 text-plum-900' : 'border-transparent text-ink-muted hover:text-ink',
            )}
          >
            {c.label}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {list.length} cerita ditampilkan
      </p>
      <ul key={active} className="grid grid-cols-1 gap-y-12 md:grid-cols-6 md:gap-x-8 lg:gap-y-[72px]">
        {list.map((s, i) => {
          const size = sizeAt(i)
          return (
            <Reveal as="li" key={s.slug} delay={(i % 3) * 100} className={span[size]}>
              <StoryCard s={s} size={size} priority={i === 0} />
            </Reveal>
          )
        })}
      </ul>
    </>
  )
}
