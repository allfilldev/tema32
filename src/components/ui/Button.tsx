import Link from 'next/link'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

type Variant = 'light' | 'dark' | 'outline'

const variants: Record<Variant, string> = {
  /** Putih di atas plum. */
  light: 'bg-white text-plum-900 hover:bg-on-plum',
  /** Plum di latar terang. */
  dark: 'bg-plum-900 text-white hover:bg-plum-700',
  outline: 'border border-line-mist bg-white text-plum-900 hover:border-plum-900',
}

export const buttonClass = (variant: Variant = 'dark', className?: string) =>
  cn('btn t-btn inline-flex h-[52px] items-center justify-center gap-3 px-5 text-center transition-colors duration-300 lg:h-[54px] lg:px-[30px]', variants[variant], className)

export function ButtonLink({ variant = 'dark', className, ...props }: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link {...props} className={buttonClass(variant, className)} />
}

export function Button({ variant = 'dark', className, type = 'button', ...props }: ComponentProps<'button'> & { variant?: Variant }) {
  return <button type={type} {...props} className={buttonClass(variant, className)} />
}
