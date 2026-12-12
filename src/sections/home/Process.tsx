import { Reveal, RevealText } from '@/components/motion/Reveal'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { processSteps } from '@/content/process'
import { cn } from '@/lib/cn'

/** Proses 6 langkah dengan garis progres (desktop) atau garis vertikal (HP). */
export function Process() {
  return (
    <section data-tone="light" className="section-y bg-white">
      <div className="wrap">
        <Eyebrow>Proses</Eyebrow>
        <RevealText as="h2" text="Dirancang dengan tenang, dijaga sampai akhir." className="t-h2 mt-3.5 mb-6 max-w-[760px] lg:mt-5 lg:mb-12" />
        <div aria-hidden="true" className="relative hidden h-px bg-line lg:block">
          <Reveal variant="draw" className="absolute inset-y-0 left-0 w-[34%] bg-plum-900" />
        </div>
        <ol className="flex flex-col gap-[18px] border-l border-line pl-5 lg:grid lg:grid-cols-6 lg:gap-7 lg:border-0 lg:pt-8 lg:pl-0">
          {processSteps.map((st, n) => (
            <Reveal as="li" key={st.no} delay={n * 90} className="flex flex-col gap-0.5 lg:gap-2.5">
              <span className="text-[11px] tracking-[0.14em] text-ink-muted lg:text-[12px] lg:tracking-[0.16em]">
                {st.no} · {st.when}
              </span>
              <span className={cn('font-display text-[20px] leading-[1.25] lg:text-[22px]', n < 2 && 'lg:text-plum-900')}>{st.name}</span>
              <span className="hidden text-[14px] leading-[1.6] text-ink-muted lg:block">{st.line}</span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
