import type { Metadata } from 'next'
import { ClosingCta } from '@/sections/home/ClosingCta'
import { Collage } from '@/sections/home/Collage'
import { Exclusive } from '@/sections/home/Exclusive'
import { Faq } from '@/sections/home/Faq'
import { Founder } from '@/sections/home/Founder'
import { HeroSlider } from '@/sections/home/HeroSlider'
import { Process } from '@/sections/home/Process'
import { ServicesPreview } from '@/sections/home/ServicesPreview'
import { Testimonials } from '@/sections/home/Testimonials'
import { WeddingsPreview } from '@/sections/home/WeddingsPreview'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = {
  ...pageMeta({
    title: 'Perencanaan dan desain pernikahan',
    description: 'Ikrar menjaga pernikahan di Jawa, Bali, Lombok, dan Labuan Bajo, hanya empat setiap bulan, supaya keluarga bisa hadir tanpa menjadi panitia.',
    path: '/',
  }),
}

export default function Home() {
  return (
    <>
      <HeroSlider />
      <Exclusive />
      <ServicesPreview />
      <WeddingsPreview />
      <Collage />
      <Process />
      <Founder />
      <Testimonials />
      <Faq />
      <ClosingCta image="/images/beranda/penutup.webp" alt="Ballroom kosong dengan dekor selesai sebelum tamu datang" withSub />
    </>
  )
}
