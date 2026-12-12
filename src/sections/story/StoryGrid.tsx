'use client'

import { useState } from 'react'
import { Lightbox } from '@/components/Lightbox'
import { Reveal } from '@/components/motion/Reveal'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Photo } from '@/components/ui/Photo'
import type { GalleryImage } from '@/lib/types'

/** Galeri 2: grid 3 kolom, klik membuka lightbox untuk seluruh foto galeri. */
export function StoryGrid({ images, offset }: { images: GalleryImage[]; offset: number }) {
  const [open, setOpen] = useState<number | null>(null)
  const grid = images.slice(offset)
  return (
    <section data-tone="light" className="bg-white pb-14 lg:pb-28">
      <div className="wrap">
        <div className="mb-6 flex items-baseline justify-between gap-4 lg:mb-8">
          <Eyebrow>Galeri</Eyebrow>
          <span className="text-[13px] text-ink-muted">Ketuk foto untuk memperbesar</span>
        </div>
        <ul className="grid grid-cols-2 items-start gap-3 md:grid-cols-3 lg:gap-6">
          {grid.map((g, i) => (
            <Reveal as="li" key={g.image} delay={(i % 3) * 100}>
              <button type="button" onClick={() => setOpen(offset + i)} aria-label={`Perbesar foto ${offset + i + 1}: ${g.alt}`} className="hz block w-full cursor-zoom-in text-left">
                <Photo src={g.image} alt="" ratio={g.ratio.replace(':', ' / ')} sizes="(min-width: 768px) 30vw, 50vw" />
              </button>
            </Reveal>
          ))}
        </ul>
      </div>
      {open !== null && <Lightbox images={images} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </section>
  )
}
