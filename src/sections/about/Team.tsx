import { Reveal, RevealText } from '@/components/motion/Reveal'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Photo } from '@/components/ui/Photo'
import { about } from '@/content/about'
import { team } from '@/content/team'

/** Tim inti: 2 potret besar 3:4 dengan bio, 3 potret kecil 1:1. */
export function Team() {
  const large = team.filter((m) => m.size === 'large')
  const small = team.filter((m) => m.size === 'small')
  return (
    <section data-tone="light" className="bg-mist py-14 lg:py-28">
      <div className="wrap">
        <Eyebrow>{about.team.eyebrow}</Eyebrow>
        <RevealText as="h2" text={about.team.title} className="t-h2 mt-3.5 mb-8 [--h2:56px] lg:mt-5 lg:mb-14" />
        <ul className="grid gap-10 md:grid-cols-2 lg:gap-8">
          {large.map((m, n) => (
            <li key={m.name} className="grid items-end gap-5 sm:grid-cols-[5fr_4fr] lg:gap-7">
              <Photo src={m.image} alt={m.alt} ratio="3 / 4" sizes="(min-width: 1024px) 28vw, (min-width: 640px) 50vw, 100vw" reveal delay={n * 150} />
              <Reveal delay={n * 150 + 200} className="flex flex-col gap-2">
                <h3 className="t-h3">{m.name}</h3>
                <span className="text-[14px] text-ink-muted">{m.role}</span>
                <p className="t-body mt-2 text-[15px]! text-ink-muted">{m.bio}</p>
              </Reveal>
            </li>
          ))}
        </ul>
        <ul className="mt-12 grid gap-6 border-t border-line-mist pt-10 md:grid-cols-3 lg:mt-16 lg:gap-8 lg:pt-12">
          {small.map((m, n) => (
            <Reveal as="li" key={m.name} delay={n * 100} className="grid grid-cols-[96px_1fr] items-center gap-5 lg:grid-cols-[120px_1fr]">
              <Photo src={m.image} alt={m.alt} ratio="1 / 1" sizes="120px" />
              <div className="flex flex-col gap-1">
                <h3 className="font-display text-[20px] lg:text-[22px]">{m.name}</h3>
                <span className="text-[14px] text-ink-muted">{m.role}</span>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
