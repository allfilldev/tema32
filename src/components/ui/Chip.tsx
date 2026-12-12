import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

/** Chip pilihan form dengan aria-pressed (PRD 10). */
export function Chip({ pressed, className, ...props }: ComponentProps<'button'> & { pressed: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      {...props}
      className={cn(
        'min-h-11 border px-3.5 text-[14px] transition-colors duration-300 lg:px-[18px]',
        pressed ? 'border-plum-900 bg-plum-900 text-white' : 'border-line-mist bg-white text-ink hover:border-plum-900',
        className,
      )}
    />
  )
}
