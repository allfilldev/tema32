import { cn } from '@/lib/cn'

/** Label kapital kecil. Champagne hanya di atas plum (onDark). */
export function Eyebrow({ children, onDark, className, as: Tag = 'span' }: { children: React.ReactNode; onDark?: boolean; className?: string; as?: 'span' | 'p' | 'h2' }) {
  return <Tag className={cn('t-eyebrow block', onDark ? 'text-champagne' : 'text-ink-muted', className)}>{children}</Tag>
}
