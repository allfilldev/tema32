import type { Site } from '@/lib/types'
import { formatRupiahShort } from '@/lib/format'

const investmentFrom = 150_000_000

export const site: Site = {
  name: 'Ikrar',
  tagline: 'Satu hari. Dijaga sepenuhnya.',
  /** Diisi setelah nomor tema ditentukan (PRD 12). */
  url: 'https://temaN.allfilldev.com',
  description: 'Ikrar mendampingi keluarga menyiapkan pernikahan di Jawa, Bali, Lombok, dan Labuan Bajo, dan hanya menerima empat pernikahan setiap bulan.',
  topbar: 'Berbasis di Semarang · Melayani Jawa, Bali, Lombok, dan Labuan Bajo',
  topbarShort: 'Semarang · Jawa, Bali, Lombok, Labuan Bajo',
  contact: {
    whatsapp: '62895326422692',
    whatsappDisplay: '+62 895-3264-22692',
    email: 'info@allfilldev.com',
    address: 'Pd. Bukit Agung No.1 Blok H, Sumurboto, Banyumanik, Semarang',
    city: 'Semarang',
    mapsUrl: 'https://maps.app.goo.gl/rhZBkKp7CNydwZQh7',
    hours: 'Senin sampai Sabtu, 07.00 sampai 22.00 WIB',
    instagram: { url: 'https://www.instagram.com/allfilldev', handle: '@allfilldev' },
  },
  hero: {
    mode: 'photo',
    slides: [
      {
        image: '/images/hero/hero-1.webp',
        mobileImage: '/images/hero/hero-hp.webp',
        caption: 'Resepsi ballroom, Jakarta',
        alt: 'Resepsi ballroom megah dari jauh, meja panjang dan lampu kristal',
      },
      { image: '/images/hero/hero-2.webp', caption: 'Villa tebing, Uluwatu', alt: 'Pasangan di tepi tebing saat senja' },
      { image: '/images/hero/hero-3.webp', caption: 'Prosesi adat Jawa, Solo', alt: 'Pelaminan adat Jawa dengan dekor janur minimalis' },
    ],
    /** Isi bila hero.mode 'video': file mp4 di public/video, poster webp. */
    video: { src: '/video/hero.mp4', poster: '/images/hero/hero-1.webp' },
    intervalMs: 7000,
  },
  quota: {
    perMonth: 4,
    short: 'Empat pernikahan setiap bulan.',
    long: 'Kami hanya menerima empat pernikahan setiap bulan.',
  },
  investment: {
    show: true,
    from: investmentFrom,
    text: `Investasi jasa perencanaan kami mulai dari ${formatRupiahShort(investmentFrom)}, terpisah dari anggaran vendor.`,
    note: 'Anggaran vendor (venue, katering, dekorasi, dokumentasi) disusun bersama Anda dan dibayar langsung ke vendor, tanpa perantara.',
  },
}

export const nav = [
  { label: 'Layanan', href: '/layanan' },
  { label: 'Real Weddings', href: '/real-weddings' },
  { label: 'Tentang', href: '/tentang' },
] as const

export const ctaLabel = 'Jadwalkan konsultasi privat'

/** CTA pesan tema All Fill Dev (ShowcaseCTA), sama dengan allfilldev.com. */
export const studio = {
  name: 'All Fill Dev',
  url: 'https://allfilldev.com',
  whatsapp: '62895326422692',
  message: 'Halo All Fill Dev, saya sudah melihat katalog tema dan ingin konsultasi memilih tema yang cocok untuk usaha saya.',
  label: 'Chat WhatsApp Sekarang',
  ariaLabel: 'Pesan tema dari All Fill Dev',
} as const
