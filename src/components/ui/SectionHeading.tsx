import { cn } from '@/lib/cn'
import { Eyebrow } from './Eyebrow'
import { RevealText } from '../motion/Reveal'

/** Eyebrow lalu H2 dengan reveal per baris. */
export function SectionHeading({
  eyebrow,
  title,
  onDark,
  className,
  titleClassName,
  as = 'h2',
}: {
  eyebrow: string
  title: string
  onDark?: boolean
  className?: string
  titleClassName?: string
  as?: 'h1' | 'h2'
}) {
  return (
    <div className={cn('flex flex-col gap-3.5 lg:gap-5', className)}>
      <Eyebrow onDark={onDark}>{eyebrow}</Eyebrow>
      <RevealText as={as} text={title} className={cn('t-h2', titleClassName)} />
    </div>
  )
}
