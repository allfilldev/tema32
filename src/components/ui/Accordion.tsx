'use client'

import { useId, useState } from 'react'
import { cn } from '@/lib/cn'
import { Plus } from './Icons'

/** Accordion FAQ: satu terbuka pada satu waktu (PRD 7.1 butir 9). */
export function Accordion({ items, defaultOpen = 0 }: { items: { q: string; a: string }[]; defaultOpen?: number }) {
  const [open, setOpen] = useState(defaultOpen)
  const id = useId()
  return (
    <div className="border-t border-line-mist">
      {items.map((f, i) => {
        const isOpen = open === i
        return (
          <div key={f.q} className={cn('border-b border-line-mist', isOpen && 'open-q')}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${id}-${i}`}
                id={`${id}-b${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex min-h-[60px] w-full items-center justify-between gap-4 py-3.5 text-left font-display text-[18px] leading-snug text-ink lg:gap-6 lg:py-[26px] lg:text-[22px]"
              >
                <span>{f.q}</span>
                <Plus className="pm shrink-0 text-plum-900" />
              </button>
            </h3>
            <div id={`${id}-${i}`} role="region" aria-labelledby={`${id}-b${i}`} className={cn("acc", isOpen && "open")} inert={!isOpen}>
              <div>
                <p className="t-body pb-[18px] text-[15px] text-ink-muted lg:pr-16 lg:pb-7">{f.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
