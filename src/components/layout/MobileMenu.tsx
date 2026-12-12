'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ctaLabel } from '@/content/site'
import { cn } from '@/lib/cn'
import { Logo } from '../Logo'
import { lockScroll } from '../motion/SmoothScroll'
import { Close } from '../ui/Icons'
import { buttonClass } from '../ui/Button'

const items = [
  { label: 'Beranda', href: '/' },
  { label: 'Layanan', href: '/layanan' },
  { label: 'Real Weddings', href: '/real-weddings' },
  { label: 'Tentang', href: '/tentang' },
]

/** Menu HP di bawah 1024 px (PRD 8): overlay plum layar penuh, kunci scroll dan fokus, tutup dengan Escape. */
export function MobileMenu({ tone, open, setOpen }: { tone: 'dark' | 'light'; open: boolean; setOpen: (v: boolean) => void }) {
  const pathname = usePathname()
  const openerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => setOpen(false), [pathname, setOpen])

  useEffect(() => {
    if (!open) return
    lockScroll(true)
    const panel = panelRef.current
    const focusables = () => Array.from(panel?.querySelectorAll<HTMLElement>('a[href], button') ?? [])
    focusables()[0]?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        return
      }
      if (e.key !== 'Tab') return
      const f = focusables()
      if (!f.length) return
      const first = f[0]
      const last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    const opener = openerRef.current
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      lockScroll(false)
      opener?.focus()
    }
  }, [open, setOpen])

  return (
    <>
      <button
        ref={openerRef}
        type="button"
        aria-label="Buka menu"
        aria-expanded={open}
        aria-controls="menu-hp"
        onClick={() => setOpen(true)}
        className="flex size-11 flex-col items-end justify-center gap-[7px] lg:hidden"
      >
        <span className={cn('block h-px w-6', tone === 'dark' ? 'bg-on-plum' : 'bg-ink')} />
        <span className={cn('block h-px w-4', tone === 'dark' ? 'bg-on-plum' : 'bg-ink')} />
      </button>
      {open &&
        createPortal(
          <div
            ref={panelRef}
            id="menu-hp"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="on-dark load-fade fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-plum-900 px-6 pt-5 pb-10 text-on-plum lg:hidden"
            style={{ ['--d' as string]: '0ms', animationDuration: '0.4s' }}
          >
            <div className="flex h-16 items-center justify-between">
              <Logo tone="dark" />
              <button type="button" aria-label="Tutup menu" onClick={() => setOpen(false)} className="flex size-11 items-center justify-center">
                <Close />
              </button>
            </div>
            <nav aria-label="Menu HP" className="mt-12">
              <ul className="flex flex-col gap-2">
                {items.map((it, i) => (
                  <li key={it.href} className="load-up" style={{ ['--d' as string]: `${80 + i * 60}ms` }}>
                    <Link
                      href={it.href}
                      aria-current={pathname === it.href ? 'page' : undefined}
                      className="block py-1 font-display text-[40px] leading-[1.3] font-normal aria-[current=page]:text-champagne"
                    >
                      {it.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <Link href="/konsultasi" className={buttonClass('light', 'mt-auto w-full')}>
              {ctaLabel}
            </Link>
          </div>,
          document.body,
        )}
    </>
  )
}
