'use client'

import { useEffect } from 'react'

declare global {
  interface Window {
    __ikrarMotion?: boolean
  }
}

/**
 * Satu IntersectionObserver untuk seluruh situs: menambah `data-in` sekali saat [data-rv] masuk layar.
 * MutationObserver menangkap elemen baru (pindah halaman, filter). Reduced motion: `armed` dilepas, semua terlihat.
 */
export function MotionRoot() {
  useEffect(() => {
    window.__ikrarMotion = true
    const html = document.documentElement
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const showAll = () => document.querySelectorAll('[data-rv]').forEach((el) => el.setAttribute('data-in', ''))
    if (reduce.matches || !('IntersectionObserver' in window)) {
      html.classList.remove('armed')
      showAll()
      return
    }
    html.classList.add('armed')

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute('data-in', '')
            io.unobserve(e.target)
          }
        }
      },
      { threshold: 0.2 },
    )
    const observed = new WeakSet<Element>()
    const scan = () => {
      document.querySelectorAll('[data-rv]:not([data-in])').forEach((el) => {
        if (observed.has(el)) return
        observed.add(el)
        // Elemen sangat tinggi tidak pernah mencapai 20%: tampilkan saat bagian atasnya masuk.
        const r = el.getBoundingClientRect()
        if (r.height > window.innerHeight * 2.5 && r.top < window.innerHeight) {
          el.setAttribute('data-in', '')
          return
        }
        io.observe(el)
      })
    }
    scan()

    let raf = 0
    const mo = new MutationObserver(() => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        scan()
      })
    })
    mo.observe(document.body, { childList: true, subtree: true })

    const onReduce = () => {
      if (reduce.matches) {
        html.classList.remove('armed')
        showAll()
      }
    }
    reduce.addEventListener('change', onReduce)
    return () => {
      io.disconnect()
      mo.disconnect()
      cancelAnimationFrame(raf)
      reduce.removeEventListener('change', onReduce)
    }
  }, [])
  return null
}
