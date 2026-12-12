import { Reveal, RevealText } from '@/components/motion/Reveal'
import { Eyebrow } from '@/components/ui/Eyebrow'
import type { Story } from '@/lib/types'

export function StoryHighlights({ s }: { s: Story }) {
  return (
    <section data-tone="light" className="bg-white py-14 lg:py-28">
      <div className="wrap grid gap-8 lg:grid-cols-[4fr_7fr] lg:gap-24">
        <div className="flex flex-col gap-3.5 lg:gap-5">
          <Eyebrow>Yang kami kerjakan</Eyebrow>
          <RevealText as="h2" text={s.highlightsTitle} className="t-h2 [--h2:48px]" />
        </div>
        <ol className="border-t border-line">
          {s.highlights.map((h, i) => (
            <Reveal as="li" key={h} delay={i * 120} className="grid grid-cols-[48px_1fr] border-b border-line py-6 lg:grid-cols-[64px_1fr] lg:py-7">
              <span className="text-[13px] tracking-[0.16em] text-ink-muted">{String(i + 1).padStart(2, '0')}</span>
              <p className="t-body">{h}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
