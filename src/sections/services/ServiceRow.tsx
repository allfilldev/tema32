import { Reveal, RevealText } from '@/components/motion/Reveal'
import { Photo } from '@/components/ui/Photo'
import type { Service } from '@/lib/types'
import { cn } from '@/lib/cn'

/** Satu layanan: foto utama 4:5 dengan foto detail 1:1 menempel di pojok (desktop), berselang-seling kiri kanan. */
export function ServiceRow({ s, flip, first }: { s: Service; flip: boolean; first: boolean }) {
  return (
    <article
      id={s.slug}
      className={cn(
        'grid items-center gap-8 py-12 lg:gap-28 lg:py-[72px]',
        !first && 'border-t border-line',
        flip ? 'lg:grid-cols-[6fr_5fr]' : 'lg:grid-cols-[5fr_6fr]',
      )}
    >
      <div className={cn('flex flex-col gap-4 lg:relative lg:block', flip && 'lg:order-last')}>
        <Photo src={s.image} alt={s.imageAlt} ratio="4 / 5" sizes="(min-width: 1024px) 40vw, 100vw" reveal parallax={4} />
        <Reveal
          delay={300}
          className={cn(
            'w-1/2 max-w-[200px] lg:absolute lg:-bottom-10 lg:w-[200px] lg:border-[10px] lg:border-white',
            flip ? 'lg:-left-16' : 'lg:-right-16',
          )}
        >
          <Photo src={s.detailImage} alt={s.detailAlt} ratio="1 / 1" sizes="200px" />
        </Reveal>
      </div>
      <div className="flex flex-col gap-[18px] lg:gap-[22px]">
        <span className="text-[13px] tracking-[0.16em] text-ink-muted">{s.no}</span>
        <RevealText as="h2" text={s.name} className="t-h2 [--h2:56px]" />
        <Reveal as="p" className="t-body text-ink-muted">
          {s.summary}
        </Reveal>
        <p className="t-body text-[15px]!">
          <span className="t-eyebrow text-[11px]! text-ink-muted">Cocok untuk</span>
          <br />
          {s.fit}
        </p>
        <ul>
          {s.includes.map((it) => (
            <li key={it} className="flex items-center gap-3.5 border-b border-line py-3 text-[15px] lg:text-[16px]">
              <span aria-hidden="true" className="h-px w-3.5 flex-none bg-plum-900" />
              {it}
            </li>
          ))}
        </ul>
        <span className="text-[14px] text-ink-muted">{s.scale}</span>
      </div>
    </article>
  )
}
