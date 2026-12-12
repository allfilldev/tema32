import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

/**
 * Parallax CSS dengan animation-timeline: view() (PRD 8). Faktor dalam persen lewat --plx.
 * Mati di bawah 768 px dan saat reduced motion (diatur di globals.css). Untuk foto, pakai prop parallax di Photo.
 */
export function Parallax({ factor = 6, className, children }: { factor?: number; className?: string; children: ReactNode }) {
  return (
    <div className={cn('plx', className)} style={{ ['--plx' as string]: factor }}>
      {children}
    </div>
  )
}
