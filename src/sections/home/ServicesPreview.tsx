'use client'

import Link from 'next/link'
import { useState } from 'react'
import { RevealText } from '@/components/motion/Reveal'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { ArrowRight } from '@/components/ui/Icons'
import { Photo } from '@/components/ui/Photo'
import { TextLink } from '@/components/ui/TextLink'
import { services } from '@/content/services'
import { cn } from '@/lib/cn'

/** Daftar 5 layanan, foto 4:5 berganti saat hover atau fokus (Main.dc.html section 3). */
export function ServicesPreview() {
  const [active, setActive] = useState(0)
  const photos = (
    <div className="relative aspect-video w-full bg-mist lg:aspect-[4/5]">
      {services.map((s, n) => (
        <div key={s.slug} className={cn('xf absolute inset-0', n === active && 'on')} style={{ ['--xf' as string]: '0.6s' }} aria-hidden={n !== active}>
          <Photo src={s.image} alt={s.imageAlt} sizes="(min-width: 1024px) 40vw, 100vw" cover />
        </div>
      ))}
    </div>
  )
  return (
    <section data-tone="light" className="section-y bg-white">
      <div className="wrap grid items-start gap-6 lg:grid-cols-[7fr_5fr] lg:gap-20">
        <div className="flex flex-col">
          <Eyebrow>Layanan</Eyebrow>
          <RevealText as="h2" text="Lima cara kami menjaga hari Anda." className="t-h2 mt-3.5 mb-6 max-w-[620px] lg:mt-5 lg:mb-9" />
          <div className="mb-2 lg:hidden">{photos}</div>
          <ul>
            {services.map((s, n) => (
              <li key={s.slug} className="border-b border-line lg:border-t lg:border-b-0">
                <Link
                  href={`/layanan#${s.slug}`}
                  onMouseEnter={() => setActive(n)}
                  onFocus={() => setActive(n)}
                  className="group flex items-center justify-between gap-4 py-[18px] lg:grid lg:grid-cols-[56px_1fr_24px]"
                >
                  <span className={cn('order-last text-[12px] tracking-[0.16em] lg:order-none lg:text-[13px]', n === active ? 'lg:text-plum-900' : 'text-ink-muted')}>{s.no}</span>
                  <span className="flex flex-col gap-1 lg:gap-1.5">
                    <span className={cn('t-h3 transition-colors [--h3-sm:21px] [--h3:26px]', n === active ? 'lg:text-plum-900' : 'text-ink')}>{s.name}</span>
                    <span className="text-[14px] leading-[1.6] text-ink-muted lg:text-[15px]">
                      <span className="lg:hidden">{s.teaserShort}</span>
                      <span className="hidden lg:inline">{s.teaser}</span>
                    </span>
                  </span>
                  <ArrowRight className="hidden text-ink transition-transform duration-500 group-hover:translate-x-1 lg:block" />
                </Link>
              </li>
            ))}
          </ul>
          <TextLink href="/layanan" className="mt-9 hidden lg:inline-block">
            Lihat semua layanan
          </TextLink>
        </div>
        <div data-rv="" className="rv-image mt-16 hidden lg:block">
          <div className="rv-clip">{photos}</div>
        </div>
      </div>
    </section>
  )
}
