import type { ConsultationAnswers } from '@/lib/types'

/** Opsi dan teks bantu form konsultasi (Konsultasi.dc.html). */
export const consultation = {
  panel: {
    eyebrow: 'Konsultasi privat',
    title: 'Ceritakan rencana Anda.',
    body: 'Pertemuan pertama sekitar 60 menit, tanpa biaya dan tanpa kewajiban. Rencana yang belum lengkap pun tidak apa-apa.',
    bodyMobile:
      'Sekitar 60 menit, tanpa biaya dan tanpa kewajiban. Lewat video call, di kantor kami, atau di kediaman keluarga. Ketersediaan tanggal kami konfirmasi saat konsultasi.',
    points: [
      'Bisa lewat video call, di kantor kami, atau kami yang datang ke kediaman keluarga.',
      'Ketersediaan tanggal kami konfirmasi saat konsultasi.',
      'Data yang Anda isi hanya dipakai untuk menghubungi Anda.',
    ],
  },
  availabilityNote: 'Ketersediaan tanggal kami konfirmasi saat konsultasi.',
  steps: ['Tentang Anda', 'Tentang acara', 'Anggaran dan catatan'],
  by: ['Calon pengantin', 'Orang tua', 'Keluarga lain'],
  contact: ['WhatsApp', 'Telepon', 'Email'],
  time: ['Pagi', 'Siang', 'Sore', 'Malam'],
  months: ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'],
  locations: ['Jakarta', 'Semarang', 'Surabaya', 'Bandung', 'Bali', 'Lombok', 'Labuan Bajo'],
  guests: ['Di bawah 100', '100 sampai 300', '300 sampai 500', '500 sampai 1.000', '1.000 sampai 2.000', 'Di atas 2.000'],
  types: ['Resepsi ballroom', 'Adat Jawa', 'Adat Sunda', 'Intimate wedding', 'Destination wedding', 'Lamaran'],
  budget: ['Di bawah Rp1 miliar', 'Rp1 sampai 2 miliar', 'Rp2 sampai 5 miliar', 'Di atas Rp5 miliar', 'Belum ditentukan'],
  budgetHelp: 'Perkiraan kasar sudah cukup. Anggaran total mencakup venue, katering, dekorasi, dan vendor lain.',
  pref: ['Video call', 'Di kantor Ikrar', 'Di kediaman keluarga'],
  notesMax: 500,
  notesPlaceholder: 'Apa pun yang penting bagi keluarga, misalnya adat yang dijalankan, tamu kehormatan, atau hal yang Anda khawatirkan.',
  errors: {
    by: 'Mohon pilih siapa yang mengisi formulir ini.',
    filler: 'Mohon isi nama Anda, agar kami tahu harus menyapa siapa.',
    names: 'Mohon isi nama kedua mempelai.',
    contact: 'Mohon pilih cara yang paling nyaman untuk menghubungi Anda.',
    email: 'Alamat email ini sepertinya belum lengkap. Mohon periksa kembali.',
    date: 'Mohon pilih bulan dan tahun. Bila belum ada, centang Belum ditentukan.',
    location: 'Mohon isi kota atau tempat acara. Perkiraan pun tidak apa-apa.',
    guests: 'Mohon pilih perkiraan jumlah tamu. Angka kasar sudah cukup.',
    types: 'Mohon pilih minimal satu jenis acara.',
    budget: 'Mohon pilih kisaran anggaran, atau Belum ditentukan.',
    pref: 'Mohon pilih cara bertemu yang paling nyaman.',
  },
  review: {
    eyebrow: 'Tinjau',
    title: 'Baca sekali lagi sebelum dikirim.',
    help: 'Pesan ini akan terbuka di WhatsApp Anda, dan masih bisa diubah sebelum dikirim.',
    edit: ['Ubah data diri', 'Ubah detail acara', 'Ubah anggaran dan catatan'],
  },
  done: {
    eyebrow: 'Satu langkah lagi',
    title: 'Pesan Anda sudah disiapkan.',
  },
  storageKey: 'ikrar-konsultasi',
}

export const emptyAnswers: ConsultationAnswers = {
  by: '',
  filler: '',
  m1: '',
  m2: '',
  contact: '',
  email: '',
  time: '',
  month: '',
  year: '',
  undecided: false,
  location: '',
  guests: '',
  types: [],
  budget: '',
  pref: '',
  notes: '',
}
