import type { Story, StoryCategory } from '@/lib/types'

const img = (f: string) => `/images/cerita/${f}.webp`

/**
 * Urutan di sini menentukan urutan grid Real Weddings dan navigasi cerita sebelumnya/berikutnya (berputar).
 * Hanya rara-aditya yang punya galeri. Cerita lain tanpa galeri (PRD 6, 7.4).
 */
export const stories: Story[] = [
  {
    slug: 'rara-aditya',
    couple: 'Rara dan Aditya',
    categoryLabel: 'Adat Jawa',
    category: 'adat',
    location: 'Ballroom hotel, Jakarta',
    guests: 1500,
    concept: 'Jawa klasik modern',
    year: 2026,
    prepMonths: 10,
    services: ['Full Planning dan Design', 'Adat Megah'],
    intro:
      'Rara ingin adat Jawa yang lengkap, Aditya ingin tamu kantornya tetap nyaman. Kami menyusun dua prosesi dalam satu hari, dengan jalur tamu yang terpisah, sehingga keluarga inti tidak pernah terburu-buru.',
    introNote: 'Persiapan berjalan sepuluh bulan, dari survei ballroom sampai gladi bersama kedua keluarga sehari sebelumnya.',
    quote: 'Yang kami ingat bukan dekorasinya, tapi betapa tenangnya orang tua kami hari itu.',
    highlightsTitle: 'Tiga hal yang membuat hari itu tenang.',
    highlights: [
      'Dua prosesi adat dalam satu hari dengan jeda 90 menit, tanpa keluarga inti harus berlari.',
      '1.500 tamu dengan dua jalur salam terpisah untuk keluarga dan kolega.',
      'Rencana cadangan genset dan rundown alternatif yang akhirnya tidak terpakai.',
    ],
    cover: img('cover-rara-aditya'),
    coverAlt: 'Pengantin adat Jawa berjalan di lorong ballroom, tamu berdiri di kedua sisi',
    coverPortrait: img('rw-rara-aditya'),
    gallery: [
      { image: img('rara-aditya-g01'), ratio: '16:9', caption: 'Pelaminan dengan janur dan rangkaian melati, tanpa ornamen emas.', alt: 'Pelaminan Jawa dengan dekor janur dan cahaya lembut, ballroom penuh tamu' },
      { image: img('rara-aditya-g02'), ratio: '4:5', caption: 'Sungkem, sebelum tamu dipersilakan masuk.', alt: 'Pengantin saat sungkem kepada orang tua' },
      { image: img('rara-aditya-g03'), ratio: '4:5', caption: 'Meja panjang untuk keluarga besar.', alt: 'Meja tamu panjang dengan lilin dan bunga rendah' },
      { image: img('rara-aditya-g04'), ratio: '3:4', alt: 'Siraman di taman rumah keluarga' },
      { image: img('rara-aditya-g05'), ratio: '1:1', alt: 'Detail paes dan sanggul' },
      { image: img('rara-aditya-g06'), ratio: '3:4', alt: 'Kedua keluarga berfoto di depan pelaminan' },
      { image: img('rara-aditya-g07'), ratio: '1:1', alt: 'Kue pengantin putih bertingkat' },
      { image: img('rara-aditya-g08'), ratio: '3:4', alt: 'Tamu menikmati hidangan, ballroom remang' },
      { image: img('rara-aditya-g09'), ratio: '1:1', alt: 'Pasangan tertawa di akhir acara' },
    ],
    featured: true,
  },
  {
    slug: 'nadia-rafi',
    couple: 'Nadia dan Rafi',
    categoryLabel: 'Intimate',
    category: 'intimate',
    location: 'Villa tebing, Uluwatu',
    guests: 80,
    concept: 'Makan malam di tepi tebing',
    year: 2026,
    prepMonths: 7,
    services: ['Intimate Wedding', 'Destination Wedding'],
    intro:
      'Nadia dan Rafi hanya mengundang delapan puluh orang terdekat. Kami menata upacara saat matahari turun dan makan malam di satu meja panjang, dengan rencana cadangan angin yang disiapkan sejak survei pertama.',
    quote: 'Delapan puluh tamu di tebing, angin kencang, dan semuanya tetap tepat waktu.',
    highlightsTitle: 'Yang kami jaga di hari itu.',
    highlights: [
      'Jadwal upacara disusun mengikuti jam matahari terbenam.',
      'Tenda transparan siap dipasang dalam 20 menit bila angin berubah.',
      'Tamu dijemput dari hotel ke villa dalam tiga gelombang, tanpa ada yang menunggu lama.',
    ],
    cover: img('cover-nadia-rafi'),
    coverAlt: 'Pasangan di tepi tebing, gaun tertiup angin, laut luas',
    coverPortrait: img('rw-nadia-rafi'),
    gallery: [],
    featured: true,
  },
  {
    slug: 'sekar-bima',
    couple: 'Sekar dan Bima',
    categoryLabel: 'Adat Sunda',
    category: 'adat',
    location: 'Gedung heritage, Bandung',
    guests: 900,
    concept: 'Sunda klasik di gedung kolonial',
    year: 2025,
    prepMonths: 9,
    services: ['Full Planning dan Design', 'Adat Megah'],
    intro:
      'Keluarga Sekar menginginkan rangkaian adat Sunda yang utuh, dari siraman sampai sawer. Kami menata prosesi di gedung heritage agar tetap khidmat untuk sembilan ratus tamu.',
    quote: 'Setiap prosesi berjalan seperti yang diajarkan nenek kami, tanpa ada yang tergesa.',
    highlightsTitle: 'Yang kami jaga di hari itu.',
    highlights: [
      'Rundown prosesi adat per menit, disusun bersama penasihat adat keluarga.',
      'Alur tamu yang tidak memotong jalur prosesi.',
      'Gladi lengkap di gedung sehari sebelumnya.',
    ],
    cover: img('cover-sekar-bima'),
    coverAlt: 'Pengantin Sunda dengan siger saat prosesi, aula bergaya kolonial',
    coverPortrait: img('cover-sekar-bima'),
    gallery: [],
    featured: false,
  },
  {
    slug: 'clarissa-evan',
    couple: 'Clarissa dan Evan',
    categoryLabel: 'Destination',
    category: 'destination',
    location: 'Resort tepi laut, Labuan Bajo',
    guests: 120,
    concept: 'Makan malam di dek kayu saat senja',
    year: 2026,
    prepMonths: 8,
    services: ['Destination Wedding'],
    intro:
      'Seratus dua puluh tamu terbang ke Labuan Bajo untuk tiga hari acara. Kami mengatur perjalanan, kamar, dan jadwal kapal, sehingga keluarga bisa ikut menikmati hari-hari itu bersama tamunya.',
    quote: 'Tamu kami datang dari empat kota, dan tidak ada satu pun yang tertinggal kapal.',
    highlightsTitle: 'Yang kami jaga di hari itu.',
    highlights: [
      'Kedatangan tamu dari empat kota diatur dalam dua hari, dengan penjemputan di setiap gelombang.',
      'Vendor setempat yang kami uji langsung sebelum kontrak.',
      'Rencana cadangan cuaca untuk makan malam di dek.',
    ],
    cover: img('cover-clarissa-evan'),
    coverAlt: 'Makan malam di dek kayu tepi laut saat senja',
    coverPortrait: img('rw-clarissa-evan'),
    gallery: [],
    featured: true,
  },
  {
    slug: 'laras-yudha',
    couple: 'Laras dan Yudha',
    categoryLabel: 'Ballroom',
    category: 'ballroom',
    location: 'Ballroom hotel, Surabaya',
    guests: 1200,
    concept: 'Resepsi modern dengan lampu kristal',
    year: 2025,
    prepMonths: 11,
    services: ['Full Planning dan Design'],
    intro:
      'Resepsi seribu dua ratus tamu dengan lantai dansa di tengah ballroom. Kami menyusun alur salam dan hidangan agar orang tua tetap bisa menyapa setiap tamu.',
    quote: 'Sebagai orang tua, saya bisa menyalami tamu dengan tenang. Itu yang paling saya syukuri.',
    highlightsTitle: 'Yang kami jaga di hari itu.',
    highlights: [
      'Dua jalur salam agar antrean tidak lebih dari sepuluh menit.',
      'Satu koordinator yang mendampingi keluarga inti sepanjang acara.',
      'Pergantian tata ruang dari resepsi ke lantai dansa dalam 15 menit.',
    ],
    cover: img('cover-laras-yudha'),
    coverAlt: 'Ballroom dengan lampu kristal dan lantai dansa',
    coverPortrait: img('cover-laras-yudha'),
    gallery: [],
    featured: false,
  },
  {
    slug: 'anindya-kevin',
    couple: 'Anindya dan Kevin',
    categoryLabel: 'Lamaran',
    category: 'lamaran',
    location: 'Kediaman keluarga, Semarang',
    guests: 60,
    concept: 'Lamaran hangat di ruang keluarga',
    year: 2026,
    prepMonths: 3,
    services: ['Lamaran'],
    intro:
      'Pertemuan pertama dua keluarga besar di rumah keluarga Anindya. Kami menata ruang, seserahan, dan susunan acara agar khidmat tanpa terasa kaku.',
    quote: 'Rumah kami terasa lapang, padahal tamunya enam puluh orang.',
    highlightsTitle: 'Yang kami jaga di hari itu.',
    highlights: [
      'Susunan acara dan juru bicara yang disepakati kedua keluarga.',
      'Penataan seserahan yang selesai sebelum tamu tiba.',
      'Konsumsi dan penerimaan tamu dipegang kru kami, sehingga tuan rumah bisa duduk bersama keluarga.',
    ],
    cover: img('cover-anindya-kevin'),
    coverAlt: 'Seserahan tertata di ruang keluarga, cahaya siang',
    coverPortrait: img('cover-anindya-kevin'),
    gallery: [],
    featured: false,
  },
]

export const storyCategories: { id: 'semua' | StoryCategory; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'ballroom', label: 'Ballroom' },
  { id: 'adat', label: 'Adat' },
  { id: 'intimate', label: 'Intimate' },
  { id: 'destination', label: 'Destination' },
  { id: 'lamaran', label: 'Lamaran' },
]

export function getStory(slug: string) {
  return stories.find((s) => s.slug === slug)
}

/** Cerita sebelumnya dan berikutnya, berputar dari urutan di atas. */
export function getStoryNeighbours(slug: string) {
  const i = stories.findIndex((s) => s.slug === slug)
  const n = stories.length
  return { prev: stories[(i - 1 + n) % n], next: stories[(i + 1) % n] }
}

export const weddingsPage = {
  eyebrow: 'Real weddings',
  title: 'Cerita yang pernah kami jaga.',
  note: 'Nama dan cerita di sini kami tampilkan atas izin setiap keluarga.',
  cta: 'Hari Anda bisa menjadi cerita berikutnya.',
}
