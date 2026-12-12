import { consultation as c } from '@/content/consultation'
import { cn } from '@/lib/cn'
import { ChipGroup, ErrorText, Help, Legend, StepHeading, TextField, inputClass } from './fields'
import type { StepProps } from './types'

/** Tahun dari tahun berjalan sampai 2 tahun ke depan (PRD 7.6). */
const years = (() => {
  const y = new Date().getFullYear()
  return [y, y + 1, y + 2].map(String)
})()

export function StepEvent({ a, set, errors, headingRef }: StepProps) {
  const dateErr = errors['f-month'] ?? errors['f-year']
  const sel = cn(inputClass, 'appearance-none bg-[length:12px] bg-[right_16px_center] bg-no-repeat pr-10 disabled:opacity-50')
  const chevron = { backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8' fill='none' stroke='%231E1A1D'%3E%3Cpath d='M1 1l5 5 5-5'/%3E%3C/svg%3E\")" }
  return (
    <div className="flex flex-col gap-7 lg:gap-9">
      <StepHeading eyebrow="Langkah 2" title={c.steps[1]} headingRef={headingRef} />
      <fieldset className="m-0 flex min-w-0 flex-col gap-3 border-0 p-0" aria-describedby={`f-date-help${dateErr ? ' f-date-err' : ''}`}>
        <Legend>Rencana bulan dan tahun</Legend>
        <div className="grid grid-cols-[2fr_1fr] gap-4">
          <select id="f-month" aria-label="Bulan" value={a.month} disabled={a.undecided} onChange={(e) => set('month', e.target.value)} aria-invalid={errors['f-month'] ? true : undefined} className={sel} style={chevron}>
            <option value="">Bulan</option>
            {c.months.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
          <select id="f-year" aria-label="Tahun" value={a.year} disabled={a.undecided} onChange={(e) => set('year', e.target.value)} aria-invalid={errors['f-year'] ? true : undefined} className={sel} style={chevron}>
            <option value="">Tahun</option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
        <label className="flex min-h-11 items-center gap-2.5 text-[15px]">
          <input type="checkbox" checked={a.undecided} onChange={(e) => set('undecided', e.target.checked)} className="size-[18px] accent-plum-900" />
          Belum ditentukan
        </label>
        <ErrorText id="f-date-err">{dateErr}</ErrorText>
        <Help id="f-date-help">{c.availabilityNote}</Help>
      </fieldset>
      <div className="flex flex-col gap-3">
        <TextField id="f-location" label="Lokasi acara (kota atau destinasi)" value={a.location} onChange={(v) => set('location', v)} error={errors['f-location']} />
        <div className="flex flex-wrap gap-2" aria-label="Saran lokasi" role="group">
          {c.locations.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => set('location', l)}
              aria-pressed={a.location === l}
              className={cn('min-h-9 border px-3.5 text-[13px] transition-colors', a.location === l ? 'border-plum-900 bg-plum-900 text-white' : 'border-line bg-mist text-ink hover:border-plum-900')}
            >
              {l}
            </button>
          ))}
        </div>
      </div>
      <ChipGroup id="f-guests" legend="Kira-kira berapa tamu?" options={c.guests} value={a.guests} onChange={(v) => set('guests', v as string)} error={errors['f-guests']} />
      <ChipGroup id="f-types" legend="Jenis acara" optional="boleh lebih dari satu" options={c.types} value={a.types} onChange={(v) => set('types', v as string[])} onToggle={(o) => set('types', (cur) => (cur.includes(o) ? cur.filter((x) => x !== o) : [...cur, o]))} multi error={errors['f-types']} />
    </div>
  )
}
