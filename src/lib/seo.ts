import type { Metadata } from 'next'
import { site } from '@/content/site'

/** Metadata halaman: judul "<Halaman> · Ikrar", deskripsi satu kalimat, OG dengan gambar hero halaman. */
export function pageMeta({ title, description, path, image = '/images/hero/hero-1.webp' }: { title: string; description: string; path: string; image?: string }): Metadata {
  return {
    title: `${title} · Ikrar`,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'id_ID',
      siteName: 'Ikrar',
      url: path,
      title: `${title} · Ikrar`,
      description,
      images: [{ url: image }],
    },
  }
}

export function localBusinessJsonLd() {
  const c = site.contact
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: site.name,
    description: site.description,
    slogan: site.tagline,
    url: site.url,
    image: `${site.url}/images/hero/hero-1.webp`,
    telephone: `+${c.whatsapp}`,
    email: c.email,
    address: { '@type': 'PostalAddress', streetAddress: c.address, addressLocality: c.city, addressRegion: 'Jawa Tengah', addressCountry: 'ID' },
    areaServed: ['Jawa', 'Bali', 'Lombok', 'Labuan Bajo'],
    openingHours: 'Mo-Sa 07:00-22:00',
    sameAs: [c.instagram.url],
  }
}
