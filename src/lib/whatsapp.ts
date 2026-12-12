import type { ConsultationAnswers } from './types'
import { greetingByHour } from './format'

/** Trim dan rapikan spasi ganda dalam satu baris. */
export function clean(value: string | undefined): string {
  return (value ?? '').replace(/\s+/g, ' ').trim()
}

/** Catatan boleh berbaris banyak: spasi dirapikan per baris, baris kosong berlebih dibuang. */
function cleanNotes(value: string): string {
  return value
    .split(/\r?\n/)
    .map((l) => l.replace(/[ \t]+/g, ' ').trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

function relation(by: string): string {
  if (by === 'Calon pengantin') return 'calon pengantin'
  if (by === 'Orang tua') return 'orang tua dari calon pengantin'
  return 'keluarga dari calon pengantin'
}

/** Menyusun pesan konsultasi persis format PRD 7.6. */
export function buildConsultationMessage(a: ConsultationAnswers, now = new Date()): string {
  const email = clean(a.email)
  const via = clean(a.contact) + (a.contact === 'Email' && email ? ` (${email})` : '')
  const time = clean(a.time)
  const notes = cleanNotes(a.notes ?? '')
  const date = a.undecided ? 'Belum ditentukan' : clean(`${a.month} ${a.year}`)

  const lines = [
    `Selamat ${greetingByHour(now.getHours())}, Tim Ikrar.`,
    '',
    `Perkenalkan, saya ${clean(a.filler)}, ${relation(a.by)}. Kami bermaksud menjadwalkan konsultasi privat untuk rencana pernikahan berikut:`,
    '',
    `Nama pasangan: ${clean(a.m1)} dan ${clean(a.m2)}`,
    `Rencana tanggal: ${date}`,
    `Lokasi: ${clean(a.location)}`,
    `Perkiraan tamu: ${clean(a.guests)}`,
    `Jenis acara: ${a.types.map(clean).filter(Boolean).join(', ')}`,
    `Kisaran anggaran: ${clean(a.budget)}`,
    `Preferensi konsultasi: ${clean(a.pref)}`,
    `Dapat dihubungi melalui: ${via}${time ? `, ${time.toLowerCase()} hari` : ''}`,
  ]
  if (notes) lines.push('', `Catatan: ${notes}`)
  lines.push('', 'Mohon informasi jadwal konsultasi yang tersedia. Terima kasih atas perhatiannya.')
  return lines.join('\n')
}

/** https://wa.me/<phone>?text=<encodeURIComponent> */
export function waUrl(phone: string, text: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
}
