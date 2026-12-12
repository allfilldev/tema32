import type { MetadataRoute } from 'next'
import { site } from '@/content/site'
import { stories } from '@/content/stories'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/layanan', '/real-weddings', '/tentang', '/konsultasi']
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: 'monthly' as const, priority: p === '' ? 1 : 0.8 })),
    ...stories.map((s) => ({ url: `${site.url}/real-weddings/${s.slug}`, changeFrequency: 'yearly' as const, priority: 0.6 })),
  ]
}
