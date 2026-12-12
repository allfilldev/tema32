import { cn } from '@/lib/cn'

/** Tiga bilah progres form. onDark: champagne di panel plum. */
export function StepIndicator({ label, filled, onDark, className }: { label: string; filled: number; onDark?: boolean; className?: string }) {
  return (
    <div className={cn('flex flex-col gap-2.5 lg:gap-3.5', className)} aria-live="polite">
      <span className={cn('text-[11px] tracking-[0.18em] uppercase lg:text-[12px] lg:tracking-[0.2em]', onDark ? 'text-champagne' : 'text-ink-muted')}>{label}</span>
      <div className="flex gap-1.5 lg:gap-2" aria-hidden="true">
        {[1, 2, 3].map((n) => (
          <span
            key={n}
            className={cn(
              'h-0.5 flex-1 transition-colors duration-500',
              n <= filled ? (onDark ? 'bg-champagne' : 'bg-plum-900') : onDark ? 'bg-on-plum/25' : 'bg-line',
            )}
          />
        ))}
      </div>
    </div>
  )
}
