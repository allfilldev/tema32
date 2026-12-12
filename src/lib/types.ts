export type Tone = 'dark' | 'light'

export type Site = {
  name: 'Ikrar'
  tagline: string
  url: string
  description: string
  topbar: string
  topbarShort: string
  contact: {
    whatsapp: string
    whatsappDisplay: string
    email: string
    address: string
    city: string
    mapsUrl: string
    hours: string
    instagram: { url: string; handle: string }
  }
  hero: {
    mode: 'photo' | 'video'
    slides: { image: string; mobileImage?: string; caption: string; alt: string }[]
    video?: { src: string; poster: string }
    intervalMs: number
  }
  quota: { perMonth: number; short: string; long: string }
  investment: { show: boolean; from: number; text: string; note: string }
}

export type ServiceSlug = 'full' | 'destinasi' | 'adat' | 'intimate' | 'lamaran'

export type Service = {
  slug: ServiceSlug
  no: string
  name: string
  /** Kalimat pendek di daftar layanan Beranda desktop. */
  teaser: string
  /** Versi lebih pendek untuk Beranda HP (M-Beranda). */
  teaserShort: string
  summary: string
  fit: string
  includes: string[]
  scale: string
  image: string
  imageAlt: string
  detailImage: string
  detailAlt: string
}

export type StoryCategory = 'ballroom' | 'adat' | 'intimate' | 'destination' | 'lamaran'

export type GalleryImage = { image: string; ratio: '16:9' | '4:5' | '3:4' | '1:1'; caption?: string; alt: string }

export type Story = {
  slug: string
  couple: string
  categoryLabel: string
  category: StoryCategory
  location: string
  guests: number
  concept: string
  year: number
  prepMonths: number
  services: string[]
  intro: string
  introNote?: string
  quote: string
  highlightsTitle: string
  highlights: string[]
  /** Sampul utama (hero detail, kartu Real Weddings). */
  cover: string
  coverAlt: string
  /** Potongan potret 4:5 untuk kartu Beranda dan navigasi cerita. */
  coverPortrait: string
  /** Galeri 1: satu foto 16:9 lalu dua foto 4:5. Galeri 2: grid 3 kolom. */
  gallery: GalleryImage[]
  featured: boolean
}

export type TeamMember = { name: string; role: string; bio?: string; image: string; alt: string; size: 'large' | 'small' }
export type Testimonial = { quote: string; who: string; meta: string }
export type Press = { outlets: string[]; quote: { text: string; source: string } }
export type Faq = { q: string; a: string }
export type ProcessStep = { no: string; when: string; name: string; line: string }

export type ConsultationAnswers = {
  by: string
  filler: string
  m1: string
  m2: string
  contact: string
  email: string
  time: string
  month: string
  year: string
  undecided: boolean
  location: string
  guests: string
  types: string[]
  budget: string
  pref: string
  notes: string
}
