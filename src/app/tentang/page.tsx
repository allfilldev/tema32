import type { Metadata } from 'next'
import { PageHeader } from '@/components/layout/PageHeader'
import { about } from '@/content/about'
import { pageMeta } from '@/lib/seo'
import { AboutStory } from '@/sections/about/AboutStory'
import { Guarantees } from '@/sections/about/Guarantees'
import { Team } from '@/sections/about/Team'
import { Values } from '@/sections/about/Values'
import { ClosingCta } from '@/sections/home/ClosingCta'

export const metadata: Metadata = pageMeta({
  title: 'Tentang',
  description: 'Sejak 2014 Ikrar memilih tetap kecil: empat pernikahan setiap bulan, dengan wajah yang sama dari konsultasi pertama sampai hari H.',
  path: '/tentang',
  image: '/images/tentang/tentang-studio.webp',
})

export default function TentangPage() {
  return (
    <>
      <PageHeader eyebrow={about.header.eyebrow} title={about.header.title} body={about.header.body} className="[--display:96px] lg:pb-28" />
      <AboutStory />
      <Team />
      <Values />
      <Guarantees />
      <ClosingCta image="/images/tentang/tentang-cta.webp" alt="Tim berjalan di lorong ballroom membawa clipboard, dari belakang" tall />
    </>
  )
}
