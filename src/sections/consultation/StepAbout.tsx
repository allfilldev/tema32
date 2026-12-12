import { consultation as c } from '@/content/consultation'
import { ChipGroup, ErrorText, StepHeading, TextField, inputClass } from './fields'
import type { StepProps } from './types'

export function StepAbout({ a, set, errors, headingRef }: StepProps) {
  const namesErr = errors['f-m1'] ?? errors['f-m2']
  return (
    <div className="flex flex-col gap-7 lg:gap-9">
      <StepHeading eyebrow="Langkah 1" title={c.steps[0]} headingRef={headingRef} />
      <ChipGroup id="f-by" legend="Siapa yang mengisi?" options={c.by} value={a.by} onChange={(v) => set('by', v as string)} error={errors['f-by']} />
      <TextField id="f-filler" label="Nama Anda" value={a.filler} onChange={(v) => set('filler', v)} placeholder="Nama lengkap" autoComplete="name" error={errors['f-filler']} />
      <div className="flex flex-col gap-3">
        <div className="grid gap-5 md:grid-cols-2">
          {(['m1', 'm2'] as const).map((k, i) => (
            <div key={k} className="flex min-w-0 flex-col gap-3">
              <label htmlFor={`f-${k}`} className="text-[15px] font-medium text-ink">
                Nama mempelai {i + 1}
              </label>
              <input
                id={`f-${k}`}
                type="text"
                value={a[k]}
                onChange={(e) => set(k, e.target.value)}
                aria-invalid={namesErr && !a[k].trim() ? true : undefined}
                aria-describedby={namesErr ? 'f-names-err' : undefined}
                className={inputClass}
              />
            </div>
          ))}
        </div>
        <ErrorText id="f-names-err">{namesErr}</ErrorText>
      </div>
      <ChipGroup id="f-contact" legend="Paling nyaman dihubungi lewat" options={c.contact} value={a.contact} onChange={(v) => set('contact', v as string)} error={errors['f-contact']} />
      {a.contact === 'Email' && (
        <TextField id="f-email" type="email" label="Email" value={a.email} onChange={(v) => set('email', v)} autoComplete="email" error={errors['f-email']} />
      )}
      <ChipGroup id="f-time" legend="Waktu yang paling nyaman" optional="opsional" options={c.time} value={a.time} onChange={(v) => set('time', v as string)} clearable />
    </div>
  )
}
