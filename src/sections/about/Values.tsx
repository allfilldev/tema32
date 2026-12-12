import { Reveal } from '@/components/motion/Reveal'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { about } from '@/content/about'
import { cn } from '@/lib/cn'

/** Nilai: Tenang, Teliti, Tertutup. Hanya tampil di Tentang (PRD 6). */
export function Values() {
  return (
    <section data-tone="dark" className="on-dark bg-plum-900 py-14 text-on-plum lg:py-28">
      <div className="wrap">
        <Eyebrow onDark>{about.values.eyebrow}</Eyebrow>
        <Reveal variant="line" className="mt-6 h-px bg-champagne/40 lg:mt-8" />
        <ul className="grid lg:grid-cols-3">
          {about.values.items.map((v, n) => (
            <Reveal
              as="li"
              key={v.name}
              delay={n * 150}
              className={cn(
                'flex flex-col gap-3 py-8 lg:gap-3.5 lg:pt-10 lg:pb-0',
                n > 0 && 'border-t border-champagne/40 lg:border-t-0 lg:border-l lg:pl-9',
                n < 2 && 'lg:pr-9',
              )}
            >
              <h2 className="font-display text-[48px] leading-[1.1] font-light lg:text-[56px]">{v.name}</h2>
              <p className="t-body text-on-plum-muted">{v.line}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
