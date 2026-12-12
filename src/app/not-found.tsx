import type { Metadata } from 'next'
import { ButtonLink } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { TextLink } from '@/components/ui/TextLink'

export const metadata: Metadata = { title: 'Halaman tidak ditemukan · Ikrar' }

export default function NotFound() {
  return (
    <section data-tone="dark" data-overlay="" className="on-dark bg-plum-900 text-on-plum">
      <div className="wrap flex min-h-[80dvh] flex-col justify-end gap-6 pt-[160px] pb-14 lg:gap-7 lg:pt-[242px] lg:pb-24">
        <Eyebrow onDark>Halaman tidak ditemukan</Eyebrow>
        <h1 className="t-display-page max-w-[900px]">Halaman ini tidak ada dalam rencana kami.</h1>
        <p className="t-body max-w-[560px] text-on-plum-muted">Mungkin alamatnya sudah berubah. Tidak apa-apa, Anda bisa kembali ke beranda atau melihat cerita yang pernah kami jaga.</p>
        <div className="mt-2 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
          <ButtonLink href="/" variant="light">Kembali ke beranda</ButtonLink>
          <TextLink href="/real-weddings" onDark>Lihat real weddings</TextLink>
        </div>
      </div>
    </section>
  )
}
