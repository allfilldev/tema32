import { Reveal } from '@/components/motion/Reveal'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Photo } from '@/components/ui/Photo'
import { TextLink } from '@/components/ui/TextLink'
import { founder } from '@/content/team'

/** Kutipan founder (Main section 7). HP: potret kecil di samping nama. */
export function Founder() {
  const { member } = founder
  return (
    <section data-tone="light" className="section-y bg-mist">
      <div className="wrap grid items-center gap-6 lg:grid-cols-[3fr_8fr] lg:gap-24">
        <div className="flex items-end gap-[18px] lg:block">
          <Photo src={founder.image} alt={founder.alt} ratio="3 / 4" sizes="(min-width: 1024px) 25vw, 128px" reveal className="w-32 shrink-0 lg:w-full" />
          <div className="flex flex-col gap-1 lg:hidden">
            <Eyebrow className="text-[10px]">Dari founder</Eyebrow>
            <span className="text-[16px] font-medium">{member.name}</span>
            <span className="text-[13px] text-ink-muted">{member.role}</span>
          </div>
        </div>
        <div className="flex flex-col gap-8">
          <Eyebrow className="hidden lg:block">Dari founder</Eyebrow>
          <Reveal as="blockquote" className="t-quote text-plum-900">
            <p>&ldquo;{founder.quote}&rdquo;</p>
          </Reveal>
          <div className="hidden flex-col gap-1 lg:flex">
            <span className="text-[16px] font-medium">{member.name}</span>
            <span className="text-[14px] text-ink-muted">{member.role}</span>
          </div>
          <TextLink href="/tentang" className="hidden lg:inline-block">
            Kenali tim kami
          </TextLink>
        </div>
      </div>
    </section>
  )
}
