'use client'

import { useState } from 'react'
import { Reveal } from '@/components/motion/Reveal'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { ArrowLeft, ArrowRight } from '@/components/ui/Icons'
import { press } from '@/content/press'
import { testimonials } from '@/content/testimonials'
import { cn } from '@/lib/cn'

/** 3 testimoni dengan navigasi manual dan baris liputan media (Main section 8). */
export function Testimonials() {
  const [t, setT] = useState(0)
  const n = testimonials.length
  const pad = (v: number) => String(v).padStart(2, '0')
  const nav = 'flex size-11 items-center justify-center border border-line bg-white transition-colors hover:border-plum-900 lg:size-12'
  return (
    <section data-tone="light" className="bg-white py-14 lg:pt-24 lg:pb-[88px]" aria-roledescription="carousel" aria-label="Kata keluarga">
      <div className="wrap flex flex-col items-center gap-4 text-center lg:gap-8">
        <Eyebrow>Kata keluarga</Eyebrow>
        <Reveal className="grid w-full max-w-[920px]">
          {testimonials.map((q, i) => (
            <figure key={q.who} aria-hidden={i !== t} className={cn('xf col-start-1 row-start-1 flex flex-col gap-4 lg:gap-8', i === t && 'on')} style={{ ['--xf' as string]: '0.7s' }}>
              <blockquote className="font-display text-[26px] leading-[1.3] lg:text-[36px]">
                <p>&ldquo;{q.quote}&rdquo;</p>
              </blockquote>
              <figcaption className="flex flex-col gap-0.5 lg:gap-1">
                <span className="text-[15px] font-medium lg:text-[16px]">{q.who}</span>
                <span className="text-[13px] text-ink-muted lg:text-[14px]">{q.meta}</span>
              </figcaption>
            </figure>
          ))}
        </Reveal>
        <div className="mt-1 flex items-center gap-[18px] lg:gap-5">
          <button type="button" aria-label="Testimoni sebelumnya" onClick={() => setT((t + n - 1) % n)} className={nav}>
            <ArrowLeft size={18} />
          </button>
          <span className="text-[12px] tracking-[0.2em] text-ink-muted" aria-live="polite">
            {pad(t + 1)} / {pad(n)}
          </span>
          <button type="button" aria-label="Testimoni berikutnya" onClick={() => setT((t + 1) % n)} className={nav}>
            <ArrowRight size={18} />
          </button>
        </div>

        <div className="mt-5 flex w-full flex-col gap-3 border-t border-line pt-6 text-left lg:mt-10 lg:items-center lg:gap-6 lg:pt-9 lg:text-center">
          <Eyebrow className="text-[10px] lg:text-[11px]">Diliput oleh</Eyebrow>
          <ul className="grid grid-cols-2 gap-2.5 font-display text-[15px] tracking-[0.1em] text-ink-muted uppercase lg:flex lg:items-center lg:justify-center lg:gap-10 lg:text-[22px] lg:tracking-[0.12em]">
            {press.outlets.map((o, i) => (
              <li key={o} className="flex items-center gap-10">
                {i > 0 && <span aria-hidden="true" className="hidden h-6 w-px bg-line lg:block" />}
                {o}
              </li>
            ))}
          </ul>
          <p className="hidden text-[15px] text-ink-muted lg:block">
            &ldquo;{press.quote.text}&rdquo; · {press.quote.source}
          </p>
        </div>
      </div>
    </section>
  )
}
