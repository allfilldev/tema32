'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { StepIndicator } from '@/components/ui/StepIndicator'
import { consultation as c, emptyAnswers } from '@/content/consultation'
import { site } from '@/content/site'
import type { ConsultationAnswers } from '@/lib/types'
import { buildConsultationMessage, waUrl } from '@/lib/whatsapp'
import { DoneState } from './DoneState'
import { ReviewMessage } from './ReviewMessage'
import { StepAbout } from './StepAbout'
import { StepBudget } from './StepBudget'
import { StepEvent } from './StepEvent'
import type { Errors, Step } from './types'
import { validateStep } from './validate'

type Saved = { a: ConsultationAnswers; step: Step }

function load(): Saved | null {
  try {
    const raw = sessionStorage.getItem(c.storageKey)
    if (!raw) return null
    const v = JSON.parse(raw) as Partial<Saved>
    return { a: { ...emptyAnswers, ...v.a }, step: v.step ?? 1 }
  } catch {
    return null
  }
}

/** Salin teks: Clipboard API, lalu execCommand, lalu memilih teks pesan agar bisa disalin manual. */
async function copyText(text: string, fallbackEl?: HTMLElement | null): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    let ok = false
    try {
      ok = document.execCommand('copy')
    } catch {}
    ta.remove()
    if (!ok && fallbackEl) {
      const range = document.createRange()
      range.selectNodeContents(fallbackEl)
      const sel = window.getSelection()
      sel?.removeAllRanges()
      sel?.addRange(range)
    }
    return ok
  }
}

/**
 * Form konsultasi privat (PRD 7.6): 3 langkah, tinjau pesan, layar selesai.
 * Jawaban disimpan di sessionStorage setiap berubah. Tidak ada data yang dikirim ke server.
 */
export function ConsultationForm() {
  const [a, setA] = useState<ConsultationAnswers>(emptyAnswers)
  const [step, setStep] = useState<Step>(1)
  const [errors, setErrors] = useState<Errors>({})
  const [copied, setCopied] = useState(false)
  const [ready, setReady] = useState(false)
  const formTop = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const messageRef = useRef<HTMLDivElement>(null)
  const moved = useRef(false)

  useEffect(() => {
    const saved = load()
    if (saved) {
      setA(saved.a)
      setStep(saved.step)
    }
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    try {
      sessionStorage.setItem(c.storageKey, JSON.stringify({ a, step }))
    } catch {}
  }, [a, step, ready])

  // Setiap berganti langkah: scroll ke atas form dan fokus ke judul langkah.
  useEffect(() => {
    if (!moved.current) return
    moved.current = false
    const el = formTop.current
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 96
      if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true })
      else window.scrollTo({ top: y })
    }
    headingRef.current?.focus({ preventScroll: true })
  }, [step])

  useEffect(() => {
    if (!copied) return
    const t = window.setTimeout(() => setCopied(false), 2500)
    return () => window.clearTimeout(t)
  }, [copied])

  const set = useCallback(<K extends keyof ConsultationAnswers>(k: K, v: ConsultationAnswers[K] | ((prev: ConsultationAnswers[K]) => ConsultationAnswers[K])) => {
    setA((prev) => ({ ...prev, [k]: typeof v === 'function' ? (v as (p: ConsultationAnswers[K]) => ConsultationAnswers[K])(prev[k]) : v }))
    setErrors((prev) => (Object.keys(prev).length ? {} : prev))
  }, [])

  const goTo = (s: Step) => {
    moved.current = true
    setErrors({})
    setCopied(false)
    setStep(s)
  }

  const next = () => {
    if (typeof step !== 'number') return
    const errs = validateStep(step, a)
    const first = Object.keys(errs)[0]
    if (first) {
      setErrors(errs)
      requestAnimationFrame(() => document.getElementById(first)?.focus())
      return
    }
    goTo(step === 3 ? 'review' : ((step + 1) as Step))
  }

  const message = buildConsultationMessage(a)
  const href = waUrl(site.contact.whatsapp, message)
  const copy = async () => {
    await copyText(message, messageRef.current)
    setCopied(true)
  }
  const copyLabel = copied ? 'Pesan tersalin' : 'Salin pesan'

  const filled = typeof step === 'number' ? step : 3
  const stepLabel = typeof step === 'number' ? `Langkah ${step} dari 3` : step === 'review' ? 'Tinjau pesan' : 'Selesai'
  const props = { a, set, errors, headingRef }

  return (
    <section data-tone="light" className="bg-white pt-[98px] lg:pt-[122px]">
      <div className="flex flex-col lg:flex-row lg:items-stretch">
        {/* Panel plum: kepala di HP, panel kiri sticky di desktop. */}
        <aside data-tone="dark" className="on-dark bg-plum-900 text-on-plum lg:w-[min(560px,40%)] lg:flex-none">
          <div className="flex flex-col gap-4 px-6 pt-10 pb-8 lg:sticky lg:top-0 lg:min-h-[calc(100svh-84px)] lg:gap-7 lg:px-16 lg:py-24">
            <span className="t-eyebrow load-up text-champagne">{c.panel.eyebrow}</span>
            <h1 className="t-display-page load-up [--display:64px]" style={{ ['--d' as string]: '120ms' }}>
              {c.panel.title}
            </h1>
            <p className="load-up text-[15px] leading-[1.65] text-on-plum-muted lg:hidden" style={{ ['--d' as string]: '240ms' }}>
              {c.panel.bodyMobile}
            </p>
            <p className="load-up hidden text-[17px] leading-[1.7] text-on-plum-muted lg:block" style={{ ['--d' as string]: '240ms' }}>
              {c.panel.body}
            </p>
            <ul className="mt-2 hidden border-t border-champagne/40 lg:block">
              {c.panel.points.map((p) => (
                <li key={p} className="border-b border-champagne/40 py-[18px] text-[15px] leading-[1.6]">
                  {p}
                </li>
              ))}
            </ul>
            <StepIndicator label={stepLabel} filled={filled} onDark className="mt-auto hidden lg:flex" />
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <div className="sticky top-[var(--header-visible,0px)] z-10 border-b border-line bg-white px-6 py-4 transition-[top] duration-500 lg:hidden">
            <StepIndicator label={stepLabel} filled={filled} />
          </div>
          <div ref={formTop} className="px-6 pt-8 pb-14 lg:px-24 lg:pt-24 lg:pb-28">
            <div className={`max-w-[680px] transition-opacity duration-300 ${ready ? 'opacity-100' : 'opacity-0'}`}>
              {step === 'review' ? (
                <ReviewMessage
                  message={message}
                  href={href}
                  onEdit={goTo}
                  onOpen={() => goTo('done')}
                  onCopy={copy}
                  copyLabel={copyLabel}
                  messageRef={messageRef}
                  headingRef={headingRef}
                />
              ) : step === 'done' ? (
                <DoneState onCopy={copy} copyLabel={copyLabel} onEdit={() => goTo(1)} headingRef={headingRef} />
              ) : (
                <form
                  noValidate
                  onSubmit={(e) => {
                    e.preventDefault()
                    next()
                  }}
                  className="flex flex-col gap-7 lg:gap-9"
                >
                  {step === 1 && <StepAbout {...props} />}
                  {step === 2 && <StepEvent {...props} />}
                  {step === 3 && <StepBudget {...props} />}
                  <div className={`flex gap-4 border-t border-line pt-3 ${step === 1 ? 'justify-end' : 'justify-between'}`}>
                    {step !== 1 && (
                      <Button variant="outline" onClick={() => goTo((step - 1) as Step)} className="flex-1 lg:flex-none">
                        Kembali
                      </Button>
                    )}
                    <Button type="submit" variant="dark" className="flex-1 lg:flex-none">
                      {step === 3 ? 'Tinjau pesan' : 'Lanjut'}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
