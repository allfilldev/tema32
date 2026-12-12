'use client'

import Lenis from 'lenis'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

declare global {
  interface Window {
    __lenis?: Lenis
  }
}

/** Lenis lerp 0.08 (PRD 8). Mati di perangkat sentuh dan saat reduced motion. Anchor memakai offset header. */
export function SmoothScroll() {
  const pathname = usePathname()

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)')
    let lenis: Lenis | undefined
    let raf = 0
    const start = () => {
      if (lenis || !mq.matches) return
      lenis = new Lenis({ lerp: 0.08, anchors: { offset: -100 } })
      window.__lenis = lenis
      const loop = (t: number) => {
        lenis?.raf(t)
        raf = requestAnimationFrame(loop)
      }
      raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      lenis?.destroy()
      lenis = undefined
      window.__lenis = undefined
    }
    const onChange = () => (mq.matches ? start() : stop())
    start()
    mq.addEventListener('change', onChange)
    return () => {
      mq.removeEventListener('change', onChange)
      stop()
    }
  }, [])

  useEffect(() => {
    if (!window.location.hash) window.__lenis?.scrollTo(0, { immediate: true })
  }, [pathname])

  return null
}

/** Kunci scroll halaman (menu HP, lightbox). */
export function lockScroll(lock: boolean) {
  const html = document.documentElement
  if (lock) {
    window.__lenis?.stop()
    const sw = window.innerWidth - html.clientWidth
    html.style.overflow = 'hidden'
    if (sw > 0) html.style.paddingRight = `${sw}px`
  } else {
    window.__lenis?.start()
    html.style.overflow = ''
    html.style.paddingRight = ''
  }
}
