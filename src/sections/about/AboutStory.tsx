import { Reveal, RevealText } from '@/components/motion/Reveal'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Photo } from '@/components/ui/Photo'
import { about } from '@/content/about'
import { cn } from '@/lib/cn'

/** Cerita kami: foto studio 4:5, H2, 2 paragraf, 3 angka. */
export function AboutStory() {
  const s = about.story
  return (
    <section data-tone="light" className="bg-white py-14 lg:py-28">
      <div className="wrap grid items-center gap-8 lg:grid-cols-[5fr_6fr] lg:gap-24">
        <Photo src={s.image} alt={s.alt} ratio="4 / 5" sizes="(min-width: 1024px) 40vw, 100vw" reveal parallax={4} />
        <div className="flex flex-col gap-5 lg:gap-6">
          <Eyebrow>{s.eyebrow}</Eyebrow>
          <RevealText as="h2" text={s.title} className="t-h2 [--h2:56px]" />
          {s.paragraphs.map((p, n) => (
            <Reveal as="p" key={n} delay={n * 120} className="t-body text-ink-muted">
              {p}
            </Reveal>
          ))}
          <dl className="mt-4 grid grid-cols-3 border-t border-line lg:mt-6">
            {s.stats.map((st, n) => (
              <Reveal key={st.label} delay={n * 120} className={cn('flex flex-col-reverse gap-1.5 pt-6', n > 0 && 'border-l border-line pl-4 lg:pl-5', n < 2 && 'pr-4 lg:pr-5')}>
                <dt className="text-[13px] text-ink-muted lg:text-[14px]">{st.label}</dt>
                <dd className="font-display text-[32px] lg:text-[44px]">{st.value}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
