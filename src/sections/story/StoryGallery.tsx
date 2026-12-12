import { Reveal } from '@/components/motion/Reveal'
import { Photo } from '@/components/ui/Photo'
import type { GalleryImage } from '@/lib/types'

const css = (r: GalleryImage['ratio']) => r.replace(':', ' / ')

/** Galeri 1: satu foto 16:9 lalu dua foto 4:5 dengan caption. */
export function StoryGallery({ images }: { images: GalleryImage[] }) {
  const [wide, ...pair] = images
  return (
    <section data-tone="light" className="bg-white pb-14 lg:pb-28">
      <div className="wrap flex flex-col gap-8 lg:gap-10">
        <figure>
          <Photo src={wide.image} alt={wide.alt} ratio={css(wide.ratio)} sizes="(min-width: 1440px) 1312px, 100vw" reveal parallax={3} />
          {wide.caption && <figcaption className="mt-3 text-[13px] text-ink-muted">{wide.caption}</figcaption>}
        </figure>
        <div className="grid gap-8 md:grid-cols-2">
          {pair.map((g, i) => (
            <Reveal as="figure" key={g.image} delay={i * 150}>
              <Photo src={g.image} alt={g.alt} ratio={css(g.ratio)} sizes="(min-width: 768px) 46vw, 100vw" />
              {g.caption && <figcaption className="mt-3 text-[13px] text-ink-muted">{g.caption}</figcaption>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
