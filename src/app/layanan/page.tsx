import type { Metadata } from 'next'
import { PageHeader } from '@/components/layout/PageHeader'
import { services, servicesPage } from '@/content/services'
import { pageMeta } from '@/lib/seo'
import { ClosingCta } from '@/sections/home/ClosingCta'
import { AlwaysIncluded } from '@/sections/services/AlwaysIncluded'
import { Investment } from '@/sections/services/Investment'
import { ServiceRow } from '@/sections/services/ServiceRow'

export const metadata: Metadata = pageMeta({
  title: 'Layanan',
  description: 'Lima cara Ikrar mendampingi keluarga, dari lamaran 60 tamu sampai resepsi adat 2.000 tamu, dengan perhatian yang sama.',
  path: '/layanan',
  image: '/images/layanan/layanan-full.webp',
})

export default function LayananPage() {
  return (
    <>
      <PageHeader eyebrow={servicesPage.eyebrow} title={servicesPage.title} body={servicesPage.sub}>
        <nav aria-label="Lompat ke layanan" className="load-fade mt-6 border-t border-champagne/40 pt-6 lg:mt-10 lg:pt-7" style={{ ['--d' as string]: '500ms' }}>
          <ul className="t-btn flex flex-wrap gap-x-6 gap-y-3 lg:gap-9">
            {servicesPage.anchors.map((a) => (
              <li key={a.href}>
                <a href={a.href} className="nl inline-block py-2" style={{ ['--nl-line' as string]: 'var(--color-champagne)' }}>
                  {a.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>
      <section data-tone="light" className="bg-white pt-4 pb-6 lg:pt-12">
        <div className="wrap">
          {services.map((s, n) => (
            <ServiceRow key={s.slug} s={s} flip={n % 2 === 1} first={n === 0} />
          ))}
        </div>
      </section>
      <AlwaysIncluded />
      <Investment />
      <ClosingCta image="/images/layanan/layanan-cta.webp" alt="Meja resepsi intimate dengan lilin, malam" tall />
    </>
  )
}
