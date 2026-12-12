'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import type { GalleryImage } from '@/lib/types'
import { lockScroll } from './motion/SmoothScroll'
import { ArrowLeft, ArrowRight, Close } from './ui/Icons'

/** Lightbox galeri (PRD 7.4): keyboard (panah, Escape), swipe, kunci fokus dan scroll. */
export function Lightbox({ images, index, onIndex, onClose }: { images: GalleryImage[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const touchX = useRef<number | null>(null)
  const n = images.length
  const prev = () => onIndex((index - 1 + n) % n)
  const next = () => onIndex((index + 1) % n)
  const navRef = useRef({ prev, next, onClose })
  navRef.current = { prev, next, onClose }

  useEffect(() => {
    lockScroll(true)
    const opener = document.activeElement as HTMLElement | null
    ref.current?.querySelector<HTMLElement>('button')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') navRef.current.onClose()
      else if (e.key === 'ArrowLeft') navRef.current.prev()
      else if (e.key === 'ArrowRight') navRef.current.next()
      else if (e.key === 'Tab') {
        const f = Array.from(ref.current?.querySelectorAll<HTMLElement>('button') ?? [])
        if (!f.length) return
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      lockScroll(false)
      opener?.focus()
    }
  }, [])

  const img = images[index]
  const pad = (v: number) => String(v).padStart(2, '0')
  const btn = 'flex size-11 items-center justify-center border border-champagne/50 text-on-plum transition-colors hover:border-champagne'

  return createPortal(
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label="Galeri foto"
      className="on-dark load-fade fixed inset-0 z-[70] flex flex-col items-center justify-center gap-5 bg-plum-900/96 px-4 py-20 text-on-plum lg:gap-6"
      style={{ animationDuration: '0.4s' }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        touchX.current = null
        if (Math.abs(dx) > 48) (dx > 0 ? prev : next)()
      }}
    >
      <button type="button" aria-label="Tutup galeri" onClick={onClose} className={`${btn} absolute top-5 right-4 size-12 lg:top-8 lg:right-16`}>
        <Close />
      </button>
      <figure className="flex min-h-0 w-full flex-1 flex-col items-center gap-3">
        <div className="relative min-h-0 w-full max-w-[1100px] flex-1 bg-plum-800">
          <Image key={img.image} src={img.image} alt={img.alt} fill sizes="(min-width: 1100px) 1100px, 100vw" className="load-fade object-contain" style={{ animationDuration: '0.5s' }} />
        </div>
        {img.caption && <figcaption className="text-[13px] text-on-plum-muted">{img.caption}</figcaption>}
      </figure>
      <div className="flex items-center gap-5 text-[12px] tracking-[0.2em]">
        <button type="button" aria-label="Foto sebelumnya" onClick={prev} className={btn}>
          <ArrowLeft size={16} />
        </button>
        <span aria-live="polite">
          {pad(index + 1)} / {pad(n)}
        </span>
        <button type="button" aria-label="Foto berikutnya" onClick={next} className={btn}>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>,
    document.body,
  )
}
