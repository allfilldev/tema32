import { Reveal } from '@/components/motion/Reveal'
import { site } from '@/content/site'

/** Kalimat investasi. Hilang bersama teks di langkah 3 form bila investment.show false (PRD 6). */
export function Investment() {
  if (!site.investment.show) return null
  return (
    <section data-tone="light" className="section-y bg-white">
      <Reveal className="wrap flex flex-col items-center gap-3.5 text-center">
        <p className="max-w-[900px] font-display text-[24px] leading-[1.3] lg:text-[30px]">{site.investment.text}</p>
        <p className="t-body max-w-[760px] text-[15px] text-ink-muted lg:text-[16px]">{site.investment.note}</p>
      </Reveal>
    </section>
  )
}
