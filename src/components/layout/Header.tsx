import Link from 'next/link'
import { nav, site } from '@/content/site'
import { cn } from '@/lib/cn'
import { Logo } from '../Logo'

export type HeaderMode = 'overlay' | 'dark' | 'light'

/**
 * Tampilan header (Header.dc.html): topbar plum, bar 84 px (64 px di HP).
 * mode overlay: transparan di atas hero gelap. dark: plum. light: putih.
 * Logika tone dan sembunyi saat scroll ada di ToneHeader.
 */
export function Header({
  mode,
  activeHref,
  menuButton,
  backLink,
}: {
  mode: HeaderMode
  activeHref?: string
  menuButton?: React.ReactNode
  backLink?: boolean
}) {
  const dark = mode !== 'light'
  return (
    <div className={cn(dark ? 'on-dark text-on-plum' : 'text-ink')}>
      <div data-topbar="" className="flex h-[34px] items-center justify-center border-b border-champagne/25 bg-plum-900 px-4 text-center text-[10px] tracking-[0.16em] text-on-plum-muted uppercase lg:h-[38px] lg:text-[11px] lg:tracking-[0.2em]">
        <span className="lg:hidden">{site.topbarShort}</span>
        <span className="hidden lg:inline">{site.topbar}</span>
      </div>
      <div
        className={cn(
          'border-b transition-colors duration-500',
          mode === 'overlay' && 'border-on-plum/16 bg-transparent',
          mode === 'dark' && 'border-on-plum/16 bg-plum-900',
          mode === 'light' && 'border-line bg-white',
        )}
      >
        <div className="flex h-16 items-center justify-between px-5 lg:h-[84px] lg:px-16">
          <Logo tone={dark ? 'dark' : 'light'} />
          <nav aria-label="Navigasi utama" className="hidden lg:block">
            <ul className="flex gap-11">
              {nav.map((item) => {
                const active = activeHref === item.href
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className="nl t-btn inline-block py-2"
                      style={{ ['--nl-line' as string]: dark ? 'var(--color-champagne)' : 'var(--color-plum-900)' }}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
          <Link
            href="/konsultasi"
            className={cn(
              't-btn hidden h-[46px] items-center px-6 transition-colors duration-300 lg:inline-flex',
              dark ? 'bg-white text-plum-900 hover:bg-on-plum' : 'bg-plum-900 text-white hover:bg-plum-700',
            )}
          >
            Konsultasi privat
          </Link>
          {backLink ? (
            <Link href="/" className="t-btn py-3 text-[12px] text-ink-muted lg:hidden">
              Kembali
            </Link>
          ) : (
            menuButton
          )}
        </div>
      </div>
    </div>
  )
}
