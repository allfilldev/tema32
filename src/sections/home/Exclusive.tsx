import { Reveal, RevealText } from '@/components/motion/Reveal'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Photo } from '@/components/ui/Photo'
import { TextLink } from '@/components/ui/TextLink'
import { site } from '@/content/site'

/** Section eksklusif: angka 4 (Main.dc.html section 2). */
export function Exclusive() {
  return (
    <section data-tone="dark" className="on-dark section-y bg-plum-900 text-on-plum">
      <div className="wrap grid items-center gap-7 lg:grid-cols-[4fr_7fr] lg:gap-24">
        <Photo
          src="/images/beranda/eksklusif.webp"
          alt="Tangan planner merapikan kartu nama meja di meja resepsi"
          sizes="(min-width: 1024px) 34vw, 100vw"
          tone="dark"
          reveal
          className="aspect-video lg:aspect-[4/5]"
        />
        <div className="flex flex-col gap-[18px] lg:gap-6">
          <Reveal className="flex items-end gap-4 lg:flex-col lg:items-start lg:gap-6">
            <span className="t-num text-champagne" aria-hidden="true">
              {site.quota.perMonth}
            </span>
            <Eyebrow onDark className="pb-2 lg:pb-0">
              Sengaja sedikit
            </Eyebrow>
          </Reveal>
          <RevealText as="h2" text={site.quota.short} className="t-h2" />
          <Reveal as="p" delay={150} className="t-body max-w-[520px] text-on-plum-muted">
            Satu di setiap akhir pekan, tidak pernah dua acara di hari yang sama. Founder dan lead planner Anda tidak sedang memikirkan acara lain, dari gladi sampai acara selesai.
          </Reveal>
          <TextLink href="/tentang" onDark className="mt-2 hidden lg:inline-block">
            Bagaimana kami bekerja
          </TextLink>
        </div>
      </div>
    </section>
  )
}
