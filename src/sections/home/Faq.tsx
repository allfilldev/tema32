import { RevealText } from '@/components/motion/Reveal'
import { Accordion } from '@/components/ui/Accordion'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { TextLink } from '@/components/ui/TextLink'
import { faqs } from '@/content/faq'

/** FAQ 6 pertanyaan, satu terbuka (Main section 9). */
export function Faq() {
  return (
    <section data-tone="light" className="section-y bg-mist">
      <div className="wrap grid items-start gap-5 lg:grid-cols-[4fr_7fr] lg:gap-24">
        <div className="flex flex-col gap-3.5 lg:gap-5">
          <Eyebrow>Pertanyaan</Eyebrow>
          <RevealText as="h2" text="Yang sering ditanyakan keluarga." className="t-h2 [--h2:52px]" />
          <TextLink href="/layanan" className="mt-3 hidden lg:inline-block">
            Lihat layanan dan investasi
          </TextLink>
        </div>
        <div>
          <Accordion items={faqs} defaultOpen={0} />
          <TextLink href="/layanan" className="mt-6 lg:hidden">
            Lihat layanan dan investasi
          </TextLink>
        </div>
      </div>
    </section>
  )
}
