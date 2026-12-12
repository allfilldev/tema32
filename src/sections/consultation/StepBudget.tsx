import { consultation as c } from '@/content/consultation'
import { site } from '@/content/site'
import { formatRupiahShort } from '@/lib/format'
import { ChipGroup, Help, StepHeading, inputClass } from './fields'
import type { StepProps } from './types'

export function StepBudget({ a, set, errors, headingRef }: StepProps) {
  /** Kalimat investasi ikut investment.show, sama dengan halaman Layanan (PRD 6). */
  const help = site.investment.show ? `${c.budgetHelp} Jasa perencanaan kami mulai dari ${formatRupiahShort(site.investment.from)}.` : c.budgetHelp
  return (
    <div className="flex flex-col gap-7 lg:gap-9">
      <StepHeading eyebrow="Langkah 3" title={c.steps[2]} headingRef={headingRef} />
      <div className="flex flex-col gap-3">
        <ChipGroup id="f-budget" legend="Kisaran anggaran total" options={c.budget} value={a.budget} onChange={(v) => set('budget', v as string)} error={errors['f-budget']} />
        <Help>{help}</Help>
      </div>
      <ChipGroup id="f-pref" legend="Ingin bertemu di mana?" options={c.pref} value={a.pref} onChange={(v) => set('pref', v as string)} error={errors['f-pref']} />
      <div className="flex flex-col gap-3">
        <label htmlFor="f-notes" className="text-[15px] font-medium text-ink">
          Catatan untuk kami <span className="font-normal text-ink-muted">(opsional)</span>
        </label>
        <textarea
          id="f-notes"
          maxLength={c.notesMax}
          value={a.notes}
          onChange={(e) => set('notes', e.target.value.slice(0, c.notesMax))}
          placeholder={c.notesPlaceholder}
          aria-describedby="f-notes-count"
          className={`${inputClass} h-[140px] resize-y py-3.5 leading-[1.6]`}
        />
        <Help id="f-notes-count" className="text-right">
          {a.notes.length} / {c.notesMax}
        </Help>
      </div>
    </div>
  )
}
