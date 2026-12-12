'use client'

import Image, { getImageProps } from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import { buttonClass } from '@/components/ui/Button'
import { Pause, Play } from '@/components/ui/Icons'
import { ctaLabel, site } from '@/content/site'
import { cn } from '@/lib/cn'

type Slide = (typeof site.hero.slides)[number]

/** Foto slide dengan art direction: mobileImage (9:16) di bawah 768 px bila ada (PRD 9). */
function SlideImage({ slide, priority }: { slide: Slide; priority: boolean }) {
  const common = { alt: slide.alt, priority, fill: true, sizes: '100vw' } as const
  if (!slide.mobileImage) return <Image {...common} src={slide.image} alt={slide.alt} className="object-cover" />
  const { props: desktop } = getImageProps({ ...common, src: slide.image })
  const { props: mobile } = getImageProps({ ...common, src: slide.mobileImage })
  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktop.srcSet} sizes={desktop.sizes} />
      <source srcSet={mobile.srcSet} sizes={mobile.sizes} />
      <img {...mobile} alt={slide.alt} className="absolute inset-0 size-full object-cover" />
    </picture>
  )
}

/**
 * Hero Beranda (Main.dc.html, M-Beranda.dc.html): 3 slide foto penuh crossfade setiap 7 detik,
 * indikator, tombol jeda, berhenti saat tab tidak aktif. hero.mode 'video' menampilkan video loop tanpa suara.
 */
export function HeroSlider() {
  const { slides, intervalMs, mode, video } = site.hero
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const [tabHidden, setTabHidden] = useState(false)
  const [reduced, setReduced] = useState(false)
  const isVideo = mode === 'video' && !!video

  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden)
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const onMq = () => setReduced(mq.matches)
    document.addEventListener('visibilitychange', onVis)
    mq.addEventListener('change', onMq)
    return () => {
      document.removeEventListener('visibilitychange', onVis)
      mq.removeEventListener('change', onMq)
    }
  }, [])

  const running = !isVideo && !paused && !tabHidden && !reduced && slides.length > 1
  useEffect(() => {
    if (!running) return
    const t = window.setTimeout(() => setI((n) => (n + 1) % slides.length), intervalMs)
    return () => window.clearTimeout(t)
  }, [running, i, intervalMs, slides.length])

  const go = useCallback((n: number) => setI(n), [])
  const pad = (n: number) => String(n).padStart(2, '0')

  return (
    <section
      data-tone="dark"
      data-overlay=""
      aria-roledescription={isVideo ? undefined : 'carousel'}
      aria-label="Sorotan Ikrar"
      className="on-dark relative h-[max(640px,100svh)] overflow-clip bg-plum-900 text-on-plum md:h-[max(720px,100svh)] lg:h-[860px]"
    >
      <div className="load-zoom absolute inset-0">
        {isVideo ? (
          <video
            className="absolute inset-0 size-full object-cover"
            src={video.src}
            poster={video.poster}
            autoPlay={!reduced}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
        ) : (
          slides.map((s, n) => (
            <div
              key={s.image}
              className={cn('xf absolute inset-0', n === i && 'on')}
              aria-hidden={n !== i}
              role="group"
              aria-roledescription="slide"
              aria-label={`${n + 1} dari ${slides.length}`}
            >
              <SlideImage slide={s} priority={n === 0} />
            </div>
          ))
        )}
      </div>
      {/* Gradasi plum: dari bawah di HP, dari kiri di desktop. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgba(43,26,38,0.95)_0%,rgba(43,26,38,0.5)_50%,rgba(43,26,38,0.2)_100%)] lg:bg-[linear-gradient(90deg,rgba(43,26,38,0.9)_0%,rgba(43,26,38,0.55)_42%,rgba(43,26,38,0.08)_78%)]" />

      <div className="absolute inset-x-6 bottom-24 flex flex-col gap-[18px] lg:inset-x-auto lg:bottom-24 lg:left-16 lg:w-[880px] lg:gap-7">
        <span className="t-eyebrow load-up text-champagne" style={{ ['--d' as string]: '200ms' }}>
          Perencanaan dan desain pernikahan
        </span>
        <h1 className="t-display-hero">
          <span className="ln load-ln">
            <span style={{ ['--d' as string]: '300ms' }}>Satu hari.</span>
          </span>
          <span className="ln load-ln">
            <span style={{ ['--d' as string]: '420ms' }}>Dijaga sepenuhnya.</span>
          </span>
        </h1>
        <p className="t-body load-up max-w-[520px] text-on-plum-soft lg:text-[18px]" style={{ ['--d' as string]: '650ms' }}>
          Supaya keluarga bisa menikmati harinya, dari akad sampai tamu terakhir pulang. Detailnya biar kami yang jaga.
        </p>
        <div className="load-up mt-1.5 flex flex-col gap-8 lg:mt-2 lg:flex-row lg:items-center" style={{ ['--d' as string]: '800ms' }}>
          <Link href="/konsultasi" className={buttonClass('light', 'w-full lg:w-auto')}>
            {ctaLabel}
          </Link>
          <Link href="/real-weddings" className="lnk t-btn hidden self-start text-on-plum lg:inline-block" style={{ ['--lnk-line' as string]: 'var(--color-champagne)' }}>
            Lihat real weddings
          </Link>
        </div>
        <div className="load-fade flex items-center justify-between gap-4 text-[12px] text-on-plum-muted lg:text-[13px]" style={{ ['--d' as string]: '1000ms' }}>
          <span className="lg:hidden">{site.quota.short}</span>
          <span className="hidden lg:inline">{site.quota.long}</span>
          {!isVideo && (
            <Indicators className="lg:hidden" count={slides.length} active={i} onGo={go} paused={paused} onPause={() => setPaused((p) => !p)} compact />
          )}
        </div>
      </div>

      {!isVideo && (
        <div className="load-fade absolute right-16 bottom-24 hidden flex-col items-end gap-3.5 lg:flex" style={{ ['--d' as string]: '1100ms' }}>
          <Indicators count={slides.length} active={i} onGo={go} paused={paused} onPause={() => setPaused((p) => !p)} />
          <span className="text-[12px] tracking-[0.2em]" aria-hidden="true">
            {pad(i + 1)} / {pad(slides.length)}
          </span>
          <span className="text-[13px] text-on-plum-muted" aria-live="polite">
            {slides[i].caption}
          </span>
        </div>
      )}
    </section>
  )
}

function Indicators({
  count,
  active,
  onGo,
  paused,
  onPause,
  compact,
  className,
}: {
  count: number
  active: number
  onGo: (n: number) => void
  paused: boolean
  onPause: () => void
  compact?: boolean
  className?: string
}) {
  return (
    <div className={cn('flex items-center', compact ? 'gap-0' : 'gap-2.5', className)}>
      {Array.from({ length: count }, (_, n) => (
        <button
          key={n}
          type="button"
          aria-label={`Foto ${n + 1}`}
          aria-current={n === active ? 'true' : undefined}
          onClick={() => onGo(n)}
          className={cn('flex h-11 items-center', compact ? 'w-8 justify-center' : 'w-14')}
        >
          <span className={cn('block h-px transition-colors duration-500', compact ? 'w-6' : 'w-full', n === active ? 'bg-champagne' : 'bg-on-plum/35')} />
        </button>
      ))}
      <button
        type="button"
        onClick={onPause}
        aria-label={paused ? 'Putar slide' : 'Jeda slide'}
        aria-pressed={paused}
        className="ml-1 flex size-11 items-center justify-center text-on-plum-muted transition-colors hover:text-on-plum"
      >
        {paused ? <Play size={12} /> : <Pause size={12} />}
      </button>
    </div>
  )
}
