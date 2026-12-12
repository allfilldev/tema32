import { Reveal } from '@/components/motion/Reveal'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { about } from '@/content/about'
import { cn } from '@/lib/cn'

/** "Yang kami jamin": 3 kolom. Hanya tampil di Tentang (PRD 6). */
export function Guarantees() {
  return (
    <section data-tone="light" className="bg-white py-14 lg:py-28">
      <div className="wrap">
        <Eyebrow>{about.guarantees.eyebrow}</Eyebrow>
        <ol className="mt-6 grid border-y border-line lg:mt-7 lg:grid-cols-3">
          {about.guarantees.items.map((g, n) => (
            <Reveal
              as="li"
              key={g.title}
              delay={n * 120}
              className={cn('flex flex-col gap-3.5 py-8 lg:pt-10 lg:pb-11', n > 0 && 'border-t border-line lg:border-t-0 lg:border-l lg:pl-9', n < 2 && 'lg:pr-9')}
            >
              <span className="text-[12px] tracking-[0.16em] text-ink-muted">{String(n + 1).padStart(2, '0')}</span>
              <h3 className="t-h3 [--h3:26px]">{g.title}</h3>
              <p className="t-body text-[15px] text-ink-muted lg:text-[16px]">{g.line}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
