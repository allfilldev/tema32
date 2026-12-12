import { RevealText } from '@/components/motion/Reveal'
import { ButtonLink } from '@/components/ui/Button'
import { ctaLabel } from '@/content/site'
import { weddingsPage } from '@/content/stories'

/** CTA mist "Hari Anda bisa menjadi cerita berikutnya." (Real Weddings dan Detail cerita). */
export function WeddingsCta() {
  return (
    <section data-tone="light" className="bg-mist py-14 lg:py-[88px]">
      <div className="wrap flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <RevealText as="h2" text={weddingsPage.cta} className="font-display text-[32px] leading-[1.15] lg:text-[44px]" />
        <ButtonLink href="/konsultasi" variant="dark" className="w-full flex-none lg:w-auto">
          {ctaLabel}
        </ButtonLink>
      </div>
    </section>
  )
}
