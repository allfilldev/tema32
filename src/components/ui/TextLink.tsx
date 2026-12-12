import Link from 'next/link'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

/** Tautan kapital bergaris bawah. Di latar plum garisnya champagne (onDark). */
export function TextLink({ onDark, className, style, ...props }: ComponentProps<typeof Link> & { onDark?: boolean }) {
  return (
    <Link
      {...props}
      className={cn('lnk t-btn self-start', onDark ? 'text-on-plum' : 'text-plum-900', className)}
      style={{ ...(onDark ? { ['--lnk-line' as string]: 'var(--color-champagne)' } : null), ...style }}
    />
  )
}
