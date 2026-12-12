import { describe, expect, it } from 'vitest'
import type { ConsultationAnswers } from './types'
import { buildConsultationMessage, waUrl } from './whatsapp'

const base: ConsultationAnswers = {
  by: 'Orang tua',
  filler: '  Hartini   Wibowo ',
  m1: 'Rara',
  m2: 'Aditya',
  contact: 'WhatsApp',
  email: '',
  time: 'Siang',
  month: 'Juni',
  year: '2027',
  undecided: false,
  location: 'Jakarta',
  guests: '1.000 sampai 2.000',
  types: ['Resepsi ballroom', 'Adat Jawa'],
  budget: 'Rp2 sampai 5 miliar',
  pref: 'Di kediaman keluarga',
  notes: '',
}

const at = (h: number) => new Date(2027, 0, 5, h, 30)

describe('buildConsultationMessage', () => {
  it('menyusun pesan lengkap sesuai format', () => {
    expect(buildConsultationMessage(base, at(10))).toBe(
      [
        'Selamat pagi, Tim Ikrar.',
        '',
        'Perkenalkan, saya Hartini Wibowo, orang tua dari calon pengantin. Kami bermaksud menjadwalkan konsultasi privat untuk rencana pernikahan berikut:',
        '',
        'Nama pasangan: Rara dan Aditya',
        'Rencana tanggal: Juni 2027',
        'Lokasi: Jakarta',
        'Perkiraan tamu: 1.000 sampai 2.000',
        'Jenis acara: Resepsi ballroom, Adat Jawa',
        'Kisaran anggaran: Rp2 sampai 5 miliar',
        'Preferensi konsultasi: Di kediaman keluarga',
        'Dapat dihubungi melalui: WhatsApp, siang hari',
        '',
        'Mohon informasi jadwal konsultasi yang tersedia. Terima kasih atas perhatiannya.',
      ].join('\n'),
    )
  })

  it('memilih salam dari jam', () => {
    expect(buildConsultationMessage(base, at(10))).toMatch(/^Selamat pagi/)
    expect(buildConsultationMessage(base, at(11))).toMatch(/^Selamat siang/)
    expect(buildConsultationMessage(base, at(15))).toMatch(/^Selamat sore/)
    expect(buildConsultationMessage(base, at(18))).toMatch(/^Selamat malam/)
    expect(buildConsultationMessage(base, at(2))).toMatch(/^Selamat pagi/)
  })

  it('menulis email, tanggal belum ditentukan, tanpa waktu, dan catatan', () => {
    const msg = buildConsultationMessage(
      { ...base, by: 'Calon pengantin', contact: 'Email', email: ' rara@contoh.id ', time: '', undecided: true, notes: '  Ada  tamu kehormatan.  ' },
      at(20),
    )
    expect(msg).toContain('saya Hartini Wibowo, calon pengantin.')
    expect(msg).toContain('Rencana tanggal: Belum ditentukan')
    expect(msg).toContain('Dapat dihubungi melalui: Email (rara@contoh.id)\n')
    expect(msg).toContain('\n\nCatatan: Ada tamu kehormatan.\n\nMohon informasi')
  })

  it('keluarga lain dan tanpa catatan tidak menyisakan baris kosong ganda', () => {
    const msg = buildConsultationMessage({ ...base, by: 'Keluarga lain' }, at(12))
    expect(msg).toContain('keluarga dari calon pengantin.')
    expect(msg).not.toContain('Catatan')
    expect(msg).not.toMatch(/\n\n\n/)
  })
})

describe('waUrl', () => {
  it('meng-encode teks', () => {
    expect(waUrl('62895326422692', 'Halo, Tim\nIkrar')).toBe('https://wa.me/62895326422692?text=Halo%2C%20Tim%0AIkrar')
  })
})
