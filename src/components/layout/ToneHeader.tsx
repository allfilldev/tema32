'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/cn'
import { Header, type HeaderMode } from './Header'
import { MobileMenu } from './MobileMenu'

const HIDE_AFTER = 600

/**
 * Pembungkus Header (PRD 8): membaca data-tone section di bawah bar, transparan di atas hero
 * bertanda data-overlay, topbar ikut tergulung saat scroll, dan bar sembunyi saat scroll turun setelah 600 px.
 */
export function ToneHeader() {
  const pathname = usePathname()
  const ref = useRef<HTMLElement>(null)
  const [mode, setMode] = useState<HeaderMode>('overlay')
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    let lastY = window.scrollY
    let raf = 0
    const update = () => {
      raf = 0
      const y = window.scrollY
      const header = ref.current
      if (!header) return
      const barBottom = header.getBoundingClientRect().bottom
      // Section yang berada tepat di bawah bar menentukan tone.
      let next: HeaderMode = 'light'
      const sections = document.querySelectorAll<HTMLElement>('[data-tone]')
      for (const s of sections) {
        const r = s.getBoundingClientRect()
        if (r.top <= barBottom - 1 && r.bottom > barBottom - 1) {
          next = s.dataset.tone === 'dark' ? (s.hasAttribute('data-overlay') ? 'overlay' : 'dark') : 'light'
          break
        }
      }
      setMode(next)
      setScrolled(y > 8)
      if (y > HIDE_AFTER && y > lastY + 4) setHidden(true)
      else if (y < lastY - 4 || y <= HIDE_AFTER) setHidden(false)
      lastY = y
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [pathname])

  // Tinggi header yang terlihat, untuk elemen sticky lain (indikator langkah form di HP).
  useEffect(() => {
    const header = ref.current
    if (!header) return
    const visible = hidden && !menuOpen ? 0 : header.offsetHeight - (scrolled ? header.querySelector<HTMLElement>('[data-topbar]')?.offsetHeight ?? 0 : 0)
    document.documentElement.style.setProperty('--header-visible', `${visible}px`)
  }, [hidden, scrolled, menuOpen, mode])

  const activeHref = ['/layanan', '/real-weddings', '/tentang'].find((h) => pathname === h || pathname.startsWith(h + '/'))

  return (
    <header
      ref={ref}
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[var(--ease-out)]',
        hidden && !menuOpen ? '-translate-y-full' : scrolled ? '-translate-y-[34px] lg:-translate-y-[38px]' : 'translate-y-0',
      )}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-10 focus:bg-white focus:px-4 focus:py-2 focus:text-ink">
        Lewati ke konten
      </a>
      <Header
        mode={mode}
        activeHref={activeHref}
        backLink={pathname === '/konsultasi'}
        menuButton={<MobileMenu tone={mode === 'light' ? 'light' : 'dark'} open={menuOpen} setOpen={setMenuOpen} />}
      />
    </header>
  )
}
