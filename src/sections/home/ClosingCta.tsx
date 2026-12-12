import { Reveal, RevealText } from '@/components/motion/Reveal'
import { ButtonLink } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Photo } from '@/components/ui/Photo'
import { closing } from '@/content/about'
import { ctaLabel } from '@/content/site'
import { cn } from '@/lib/cn'

/**
 * Penutup gelap: foto penuh, overlay plum 60%, H2 dan tombol. Dipakai Beranda, Layanan, Tentang.
 * Parallax berlapis: foto 130% tinggi section bergeser lebih jauh, teks bergeser sedikit berlawanan arah.
 */
export function ClosingCta({ image, alt, withSub = false, tall = false }: { image: string; alt: string; withSub?: boolean; tall?: boolean }) {
  return (
    <section data-tone="dark" className={cn('on-dark relative overflow-clip bg-plum-900 text-on-plum', tall ? 'h-[460px] lg:h-[560px]' : 'h-[460px] lg:h-[520px]')}>
      <div className="plx-y absolute inset-x-0 -top-[15%] -bottom-[15%]" style={{ ['--plx' as string]: 11 }}>
        <Photo src={image} alt={alt} sizes="100vw" tone="dark" cover />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-plum-900/60" />
      <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 lg:left-1/2 lg:w-[820px] lg:-translate-x-1/2">
        <div className="plx-y flex flex-col items-center gap-[18px] text-center lg:gap-6" style={{ ['--plx' as string]: -8 }}>
          <Eyebrow onDark>{closing.eyebrow}</Eyebrow>
          <RevealText as="h2" text={closing.title} className={cn('t-h2', tall ? '[--h2:60px]' : '[--h2:64px]')} />
          {withSub && (
            <Reveal as="p" delay={150} className="t-body text-[15px] text-on-plum-soft lg:text-[17px]">
              {closing.sub}
            </Reveal>
          )}
          <ButtonLink href="/konsultasi" variant="light" className="w-full lg:mt-2 lg:w-auto">
            {ctaLabel}
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
