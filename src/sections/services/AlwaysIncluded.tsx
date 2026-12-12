import { Reveal, RevealText } from '@/components/motion/Reveal'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { about } from '@/content/about'

/** "Selalu termasuk": 6 butir grid 3 kolom di latar mist. */
export function AlwaysIncluded() {
  const a = about.alwaysIncluded
  return (
    <section data-tone="light" className="bg-mist py-14 lg:py-[104px]">
      <div className="wrap">
        <Eyebrow>{a.eyebrow}</Eyebrow>
        <RevealText as="h2" text={a.title} className="t-h2 mt-3.5 mb-8 [--h2:48px] lg:mt-5 lg:mb-12" />
        <ul className="grid border-t border-line-mist sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3 lg:gap-x-12">
          {a.items.map((it, n) => (
            <Reveal as="li" key={it} delay={(n % 3) * 90} className="border-b border-line-mist py-5 text-[16px] lg:py-6 lg:text-[17px]">
              {it}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
