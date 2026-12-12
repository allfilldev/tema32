import Link from 'next/link'
import { consultation as c } from '@/content/consultation'
import { site } from '@/content/site'

export function DoneState({ onCopy, copyLabel, onEdit, headingRef }: { onCopy: () => void; copyLabel: string; onEdit: () => void; headingRef: React.Ref<HTMLHeadingElement> }) {
  const lnk = 't-btn min-h-11 self-start border-b border-plum-900 pb-1.5 text-plum-900 lg:min-h-0'
  return (
    <div className="flex flex-col gap-6 lg:pt-10">
      <span className="t-eyebrow text-ink-muted">{c.done.eyebrow}</span>
      <h2 ref={headingRef} tabIndex={-1} className="font-display text-[36px] leading-[1.1] outline-none lg:text-[56px] lg:leading-[1.08] lg:font-light">
        {c.done.title}
      </h2>
      <p className="t-body text-ink-muted">Tinggal tekan kirim di WhatsApp. Kami akan membalas pada jam kerja, {site.contact.hours}.</p>
      <div className="flex flex-col gap-4 border-y border-line py-5 text-[14px] text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <span>WhatsApp tidak terbuka? Salin pesannya, lalu kirim ke {site.contact.whatsappDisplay}.</span>
        <button type="button" onClick={onCopy} className="h-11 flex-none self-start border border-line-mist bg-white px-[18px] text-[13px] text-plum-900 transition-colors hover:border-plum-900" aria-live="polite">
          {copyLabel}
        </button>
      </div>
      <div className="flex flex-col gap-4 sm:flex-row sm:gap-7">
        <button type="button" onClick={onEdit} className={lnk}>
          Ubah jawaban
        </button>
        <Link href="/" className={lnk}>
          Kembali ke beranda
        </Link>
        <Link href="/real-weddings" className={lnk}>
          Lihat real weddings
        </Link>
      </div>
    </div>
  )
}
