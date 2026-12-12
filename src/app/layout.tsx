import type { Metadata, Viewport } from 'next'
import { Footer } from '@/components/layout/Footer'
import { ToneHeader } from '@/components/layout/ToneHeader'
import { MotionRoot } from '@/components/motion/MotionRoot'
import { SmoothScroll } from '@/components/motion/SmoothScroll'
import { ShowcaseCTA } from '@/components/ShowcaseCTA'
import { site } from '@/content/site'
import { jost } from '@/fonts'
import { localBusinessJsonLd } from '@/lib/seo'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `Ikrar · Perencanaan dan desain pernikahan`,
  description: site.description,
  applicationName: 'Ikrar',
  formatDetection: { telephone: false },
  openGraph: { type: 'website', locale: 'id_ID', siteName: 'Ikrar', images: [{ url: '/images/hero/hero-1.webp' }] },
}

export const viewport: Viewport = {
  themeColor: '#2B1A26',
  width: 'device-width',
  initialScale: 1,
}

/**
 * Pasang `armed` sebelum paint agar elemen reveal tidak berkedip, kecuali saat reduced motion.
 * Bila MotionRoot tidak jalan dalam 3 detik (JS gagal), `armed` dilepas supaya konten tetap terlihat.
 */
const bootScript = `(function(){var d=document.documentElement;if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('armed');setTimeout(function(){if(!window.__ikrarMotion)d.classList.remove('armed')},3000)})()`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={jost.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        {/* Hanya Display 200 yang di-preload (PRD 10). Jost di-preload oleh next/font. */}
        <link rel="preload" href="/fonts/NotoSerifDisplay-200-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body className="min-h-dvh overflow-x-clip">
        <ToneHeader />
        <main id="main">{children}</main>
        <Footer />
        <ShowcaseCTA />
        <MotionRoot />
        <SmoothScroll />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd()) }} />
      </body>
    </html>
  )
}
