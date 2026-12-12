import Image from 'next/image'
import type { CSSProperties } from 'react'
import { cn } from '@/lib/cn'

type Props = {
  src: string
  alt: string
  sizes: string
  /** Rasio CSS, misalnya '4 / 5'. Tanpa rasio, ukuran dari className (mis. absolute inset-0). */
  ratio?: string
  className?: string
  imgClassName?: string
  /** Latar sebelum gambar muncul: plum-800 di section gelap, mist di section terang (PRD 9). */
  tone?: 'dark' | 'light'
  priority?: boolean
  /** Efek reveal image (clip dari bawah). */
  reveal?: boolean
  delay?: number
  /** Isi penuh induk (absolute inset-0) alih-alih relative. */
  cover?: boolean
  /** Parallax ringan dengan faktor persen. */
  parallax?: number
  style?: CSSProperties
}

export function Photo({ src, alt, sizes, ratio, className, imgClassName, tone = 'light', priority, reveal, delay, parallax, cover, style }: Props) {
  return (
    <div
      className={cn(cover ? 'absolute inset-0' : 'relative', 'overflow-clip', tone === 'dark' ? 'bg-plum-800' : 'bg-mist', reveal && 'rv-image', className)}
      style={{ aspectRatio: ratio, ...(delay ? { ['--d' as string]: `${delay}ms` } : null), ...style }}
      {...(reveal ? { 'data-rv': '' } : null)}
    >
      <div className={cn('absolute inset-0 overflow-clip', reveal && 'rv-clip')}>
        <Image
          src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn('zm object-cover', parallax && 'plx', imgClassName)}
          style={parallax ? ({ ['--plx' as string]: parallax } as CSSProperties) : undefined}
        />
      </div>
    </div>
  )
}
