import { Reveal } from '@/components/motion/Reveal'
import { Eyebrow } from '@/components/ui/Eyebrow'
import type { Story } from '@/lib/types'
import { formatNumber } from '@/lib/format'

export function StoryIntro({ s }: { s: Story }) {
  const facts = [
    ['Lokasi', s.location],
    ['Jumlah tamu', formatNumber(s.guests)],
    ['Konsep', s.concept],
    ['Persiapan', `${s.prepMonths} bulan`],
  ]
  return (
    <section data-tone="light" className="bg-white py-14 lg:py-28">
      <div className="wrap grid items-start gap-10 lg:grid-cols-[7fr_4fr] lg:gap-28">
        <div className="flex flex-col gap-5 lg:gap-6">
          <Eyebrow>Cerita</Eyebrow>
          <Reveal as="p" className="text-[19px] leading-[1.6] lg:text-[22px]">
            {s.intro}
          </Reveal>
          {s.introNote && (
            <Reveal as="p" delay={120} className="t-body text-ink-muted">
              {s.introNote}
            </Reveal>
          )}
        </div>
        <Reveal as="dl" delay={200} className="border-t border-line">
          {facts.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-6 border-b border-line py-4 text-[15px]">
              <dt className="text-ink-muted">{k}</dt>
              <dd className="text-right">{v}</dd>
            </div>
          ))}
          <div className="flex justify-between gap-6 border-b border-line py-4 text-[15px]">
            <dt className="text-ink-muted">Layanan</dt>
            <dd className="text-right">
              {s.services.map((sv, i) => (
                <span key={sv} className="block">
                  {sv}
                  {i < s.services.length - 1 ? ',' : ''}
                </span>
              ))}
            </dd>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
