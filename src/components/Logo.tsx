import Link from 'next/link'
import { cn } from '@/lib/cn'

/** Logo All Fill Dev (mask PNG, currentColor) dan wordmark IKRAR (PRD 5.4). */
export function Logo({ tone = 'light', className, href = '/' }: { tone?: 'light' | 'dark'; className?: string; href?: string | null }) {
  const inner = (
    <>
      <span aria-hidden="true" className={cn('afd-logo-mark h-[22px] w-8 lg:h-7 lg:w-10', tone === 'dark' ? 'text-logo-light' : 'text-logo')} />
      <span className="text-[14px] font-medium tracking-[0.3em] lg:text-[15px] lg:tracking-[0.32em]">IKRAR</span>
    </>
  )
  if (!href) return <span className={cn('inline-flex items-center gap-2.5 lg:gap-3.5', className)}>{inner}</span>
  return (
    <Link href={href} aria-label="Ikrar, ke beranda" className={cn('inline-flex min-h-11 items-center gap-2.5 lg:gap-3.5', className)}>
      {inner}
    </Link>
  )
}
