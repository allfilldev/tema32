import { buttonClass } from '@/components/ui/Button'
import { consultation as c } from '@/content/consultation'
import { StepHeading } from './fields'

export function ReviewMessage({
  message,
  href,
  onEdit,
  onOpen,
  onCopy,
  copyLabel,
  messageRef,
  headingRef,
}: {
  message: string
  href: string
  onEdit: (step: 1 | 2 | 3) => void
  onOpen: () => void
  onCopy: () => void
  copyLabel: string
  messageRef: React.Ref<HTMLDivElement>
  headingRef: React.Ref<HTMLHeadingElement>
}) {
  return (
    <div className="flex flex-col gap-6 lg:gap-7">
      <div className="flex flex-col gap-2.5">
        <StepHeading eyebrow={c.review.eyebrow} title={c.review.title} headingRef={headingRef} />
        <p className="text-[15px] leading-[1.6] text-ink-muted">{c.review.help}</p>
      </div>
      <div ref={messageRef} className="border border-line bg-mist px-5 py-6 text-[15px] leading-[1.75] break-words whitespace-pre-line lg:px-9 lg:py-8">
        {message}
      </div>
      <div className="flex flex-wrap gap-x-6 gap-y-2 text-[13px]">
        {c.review.edit.map((label, i) => (
          <button key={label} type="button" onClick={() => onEdit((i + 1) as 1 | 2 | 3)} className="min-h-11 border-b border-plum-900 text-plum-900 lg:min-h-0 lg:py-1">
            {label}
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-4 border-t border-line pt-3 sm:flex-row">
        <a href={href} target="_blank" rel="noopener" onClick={onOpen} className={buttonClass('dark')}>
          Buka WhatsApp
        </a>
        <button type="button" onClick={onCopy} className={buttonClass('outline')} aria-live="polite">
          {copyLabel}
        </button>
      </div>
    </div>
  )
}
