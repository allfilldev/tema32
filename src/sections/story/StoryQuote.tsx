import { Reveal } from '@/components/motion/Reveal'
import { Eyebrow } from '@/components/ui/Eyebrow'

export function StoryQuote({ quote, who }: { quote: string; who: string }) {
  return (
    <section data-tone="dark" className="on-dark bg-plum-900 py-16 text-on-plum lg:py-[120px]">
      <figure className="wrap flex flex-col items-center gap-6 text-center lg:gap-7">
        <Reveal as="blockquote" className="t-quote max-w-[980px] [--quote:44px]">
          <p>&ldquo;{quote}&rdquo;</p>
        </Reveal>
        <figcaption>
          <Eyebrow onDark>{who}</Eyebrow>
        </figcaption>
      </figure>
    </section>
  )
}
