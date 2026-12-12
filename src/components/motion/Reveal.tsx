import type { CSSProperties, ElementType, ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Variant = 'text' | 'line' | 'image' | 'fade' | 'draw'

/**
 * Pemicu reveal (PRD 8). MotionRoot mengamati semua [data-rv] dan menambah data-in sekali (threshold 0.2).
 * Varian: fade (naik dan muncul), line (garis tergambar), image (clip dari bawah), draw (garis progres),
 * text (pakai RevealText). Jangan menyarangkan Reveal di dalam Reveal.
 */
export function Reveal({
  variant = 'fade',
  as: Tag = 'div',
  delay,
  className,
  style,
  children,
  ...rest
}: {
  variant?: Variant
  as?: ElementType
  delay?: number
  className?: string
  style?: CSSProperties
  children?: ReactNode
} & Record<string, unknown>) {
  return (
    <Tag data-rv="" className={cn(`rv-${variant}`, className)} style={{ ...(delay ? { ['--d' as string]: `${delay}ms` } : null), ...style }} {...rest}>
      {children}
    </Tag>
  )
}

/** Teks yang naik per baris. Baris dipisah dengan '\n' atau diberi lewat array. */
export function RevealText({
  text,
  as: Tag = 'p',
  className,
  delay = 0,
  stagger = 90,
  onLoad,
}: {
  text: string | string[]
  as?: ElementType
  className?: string
  delay?: number
  stagger?: number
  /** Animasi saat halaman dimuat (hero), bukan saat masuk layar. */
  onLoad?: boolean
}) {
  const lines = Array.isArray(text) ? text : text.split('\n')
  const content = lines.map((l, i) => (
    <span key={i} className={cn('ln', onLoad && 'load-ln')}>
      <span style={{ ['--d' as string]: `${delay + i * stagger}ms` }}>{l}</span>
    </span>
  ))
  if (onLoad) return <Tag className={className}>{content}</Tag>
  return (
    <Tag data-rv="" className={cn('rv-text', className)}>
      {content}
    </Tag>
  )
}
