import type { Metadata } from 'next'
import { Suspense } from 'react'
import { RevealText } from '@/components/motion/Reveal'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { weddingsPage } from '@/content/stories'
import { pageMeta } from '@/lib/seo'
import { WeddingsCta } from '@/sections/weddings/WeddingsCta'
import { WeddingsGrid, WeddingsGridView } from '@/sections/weddings/WeddingsGrid'

export const metadata: Metadata = pageMeta({
  title: 'Real Weddings',
  description: 'Cerita keluarga yang pernah didampingi Ikrar, dari lamaran di ruang keluarga sampai resepsi adat 1.500 tamu.',
  path: '/real-weddings',
  image: '/images/cerita/cover-rara-aditya.webp',
})

export default function RealWeddingsPage() {
  return (
    <>
      <section data-tone="light" className="bg-white pt-[154px] pb-10 lg:pt-[234px] lg:pb-14">
        <div className="wrap flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="flex flex-col gap-5 lg:gap-6">
            <Eyebrow className="load-up">{weddingsPage.eyebrow}</Eyebrow>
            <RevealText as="h1" onLoad delay={150} text={weddingsPage.title} className="t-display-page" />
          </div>
          <p className="load-up max-w-[300px] text-[15px] leading-[1.7] text-ink-muted" style={{ ['--d' as string]: '400ms' }}>
            {weddingsPage.note}
          </p>
        </div>
      </section>
      <section data-tone="light" className="bg-white pb-14 lg:pb-28">
        <div className="wrap">
          <Suspense fallback={<WeddingsGridView active="semua" />}>
            <WeddingsGrid />
          </Suspense>
        </div>
      </section>
      <WeddingsCta />
    </>
  )
}
