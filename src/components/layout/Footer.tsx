import Link from 'next/link'
import { ctaLabel, site } from '@/content/site'
import { ButtonLink } from '../ui/Button'

const col = 'flex flex-col gap-1 lg:gap-1.5'
const head = 't-eyebrow mb-2.5 text-champagne text-[11px]!'
const a = 'text-on-plum transition-colors hover:text-champagne'

/** Footer plum (Footer.dc.html; versi HP mengikuti M-Beranda). */
export function Footer() {
  const year = new Date().getFullYear()
  const c = site.contact
  return (
    <footer data-tone="dark" className="on-dark bg-plum-900 px-6 pt-12 pb-7 text-[14px] leading-[1.7] text-on-plum-muted lg:px-16 lg:pt-16 lg:text-[15px]">
      <div className="mx-auto max-w-[1312px]">
        <div className="flex flex-col gap-7 pb-7 lg:flex-row lg:flex-wrap lg:items-end lg:justify-between lg:gap-12 lg:border-b lg:border-champagne/40 lg:pb-11">
          <p className="font-display text-[34px] leading-[1.1] font-normal text-on-plum lg:text-[72px] lg:leading-[1.02] lg:font-extralight lg:tracking-[-0.03em]">
            Satu hari.
            <br />
            Dijaga sepenuhnya.
          </p>
          <div className="hidden lg:block">
            <ButtonLink href="/konsultasi" variant="light">
              {ctaLabel}
            </ButtonLink>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-4 lg:gap-8 lg:py-10">
          <nav aria-label="Navigasi footer" className={`${col} hidden lg:flex`}>
            <span className={head}>Navigasi</span>
            <Link className={a} href="/layanan">Layanan</Link>
            <Link className={a} href="/real-weddings">Real Weddings</Link>
            <Link className={a} href="/tentang">Tentang</Link>
            <Link className={a} href="/konsultasi">Konsultasi privat</Link>
          </nav>
          <div className={`${col} border-t border-champagne/40 py-5 lg:border-0 lg:py-0`}>
            <span className={`${head} hidden lg:block`}>Kontak</span>
            <a className={a} href={`https://wa.me/${c.whatsapp}`} target="_blank" rel="noopener noreferrer">
              WhatsApp {c.whatsappDisplay}
            </a>
            <a className={a} href={`mailto:${c.email}`}>{c.email}</a>
            <span>{c.hours}</span>
          </div>
          <div className={`${col} border-t border-champagne/40 py-5 lg:border-0 lg:py-0`}>
            <span className={`${head} hidden lg:block`}>Kantor</span>
            <span>{c.address}</span>
            <a className={a} href={c.mapsUrl} target="_blank" rel="noopener noreferrer">Lihat di Google Maps</a>
            <a className={`${a} lg:hidden`} href={c.instagram.url} target="_blank" rel="noopener noreferrer">Instagram {c.instagram.handle}</a>
          </div>
          <div className={`${col} hidden lg:flex`}>
            <span className={head}>Ikuti</span>
            <a className={a} href={c.instagram.url} target="_blank" rel="noopener noreferrer">Instagram {c.instagram.handle}</a>
            <span className="text-[13px]">Foto acara kami unggah hanya dengan izin keluarga.</span>
          </div>
        </div>
        <div className="flex items-center justify-between gap-6 border-t border-champagne/20 pt-[18px] text-[12px] tracking-[0.08em] lg:pt-6">
          <span className="flex items-center gap-3">
            <span aria-hidden="true" className="afd-logo-mark hidden h-[22px] w-8 text-champagne lg:block" />© {year} Ikrar. Tema oleh All Fill Dev.
          </span>
          <span className="hidden lg:inline">Kebijakan privasi</span>
        </div>
      </div>
    </footer>
  )
}
