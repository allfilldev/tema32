import { consultation } from '@/content/consultation'
import type { ConsultationAnswers } from '@/lib/types'
import type { Errors } from './types'

const e = consultation.errors
const filled = (v: string) => v.trim().length > 0
const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())

/**
 * Galat per langkah, urut sesuai urutan field di layar (dipakai untuk fokus ke field pertama yang salah).
 * Kunci adalah id field.
 */
export function validateStep(step: 1 | 2 | 3, a: ConsultationAnswers): Errors {
  const out: Errors = {}
  if (step === 1) {
    if (!a.by) out['f-by'] = e.by
    if (!filled(a.filler)) out['f-filler'] = e.filler
    if (!filled(a.m1) || !filled(a.m2)) out[filled(a.m1) ? 'f-m2' : 'f-m1'] = e.names
    if (!a.contact) out['f-contact'] = e.contact
    else if (a.contact === 'Email' && !emailOk(a.email)) out['f-email'] = e.email
  }
  if (step === 2) {
    if (!a.undecided && (!a.month || !a.year)) out[a.month ? 'f-year' : 'f-month'] = e.date
    if (!filled(a.location)) out['f-location'] = e.location
    if (!a.guests) out['f-guests'] = e.guests
    if (a.types.length === 0) out['f-types'] = e.types
  }
  if (step === 3) {
    if (!a.budget) out['f-budget'] = e.budget
    if (!a.pref) out['f-pref'] = e.pref
  }
  return out
}
