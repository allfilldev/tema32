import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getStory, stories } from '@/content/stories'
import { pageMeta } from '@/lib/seo'
import { StoryGallery } from '@/sections/story/StoryGallery'
import { StoryGrid } from '@/sections/story/StoryGrid'
import { StoryHero } from '@/sections/story/StoryHero'
import { StoryHighlights } from '@/sections/story/StoryHighlights'
import { StoryIntro } from '@/sections/story/StoryIntro'
import { StoryNav } from '@/sections/story/StoryNav'
import { StoryQuote } from '@/sections/story/StoryQuote'
import { WeddingsCta } from '@/sections/weddings/WeddingsCta'

export const dynamicParams = false

export function generateStaticParams() {
  return stories.map((s) => ({ slug: s.slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getStory((await params).slug)
  if (!s) return {}
  return pageMeta({
    title: s.couple,
    description: `${s.categoryLabel}, ${s.location}. ${s.intro.split('. ')[0]}.`,
    path: `/real-weddings/${s.slug}`,
    image: s.cover,
  })
}

/** Galeri 1 memakai 3 foto pertama, galeri 2 sisanya. Cerita tanpa galeri: keduanya tidak dirender. */
const FIRST_GALLERY = 3

export default async function StoryPage({ params }: Props) {
  const s = getStory((await params).slug)
  if (!s) notFound()
  const hasGallery = s.gallery.length > FIRST_GALLERY
  return (
    <>
      <StoryHero s={s} />
      <StoryIntro s={s} />
      {hasGallery && <StoryGallery images={s.gallery.slice(0, FIRST_GALLERY)} />}
      <StoryQuote quote={s.quote} who={s.couple} />
      <StoryHighlights s={s} />
      {hasGallery && <StoryGrid images={s.gallery} offset={FIRST_GALLERY} />}
      <StoryNav slug={s.slug} />
      <WeddingsCta />
    </>
  )
}
