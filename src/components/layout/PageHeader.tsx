import { Reveal, RevealText } from '@/components/motion/Reveal'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { cn } from '@/lib/cn'

/** Kepala halaman gelap di bawah header transparan (Layanan, Tentang). */
export function PageHeader({ eyebrow, title, body, children, className }: { eyebrow: string; title: string; body?: string; children?: React.ReactNode; className?: string }) {
  return (
    <section data-tone="dark" data-overlay="" className="on-dark bg-plum-900 text-on-plum">
      <div className={cn('wrap flex flex-col gap-5 pt-[154px] pb-14 lg:gap-7 lg:pt-[242px] lg:pb-24', className)}>
        <Eyebrow onDark className="load-up">
          {eyebrow}
        </Eyebrow>
        <RevealText as="h1" onLoad delay={150} text={title} className="t-display-page max-w-[940px]" />
        {body && (
          <Reveal as="p" delay={300} className="t-body max-w-[680px] text-on-plum-muted lg:text-[19px]">
            {body}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  )
}
