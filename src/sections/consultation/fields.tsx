import type { ReactNode } from 'react'
import { Chip } from '@/components/ui/Chip'
import { cn } from '@/lib/cn'

export const inputClass =
  'h-[52px] w-full border border-line-mist bg-white px-4 text-[16px] text-ink outline-none transition-colors focus:border-plum-900 aria-[invalid=true]:border-plum-900'

/** Pesan galat: warna ink dengan garis kiri plum, tanpa merah (PRD 7.6). */
export function ErrorText({ id, children }: { id: string; children?: ReactNode }) {
  if (!children) return null
  return (
    <p id={id} className="border-l-2 border-plum-900 pl-2.5 text-[13px] text-ink">
      {children}
    </p>
  )
}

export function Help({ children, id, className }: { children: ReactNode; id?: string; className?: string }) {
  return (
    <p id={id} className={cn('text-[13px] leading-[1.6] text-ink-muted', className)}>
      {children}
    </p>
  )
}

export function Legend({ children, optional }: { children: ReactNode; optional?: string }) {
  return (
    <legend className="mb-3 p-0 text-[15px] font-medium text-ink">
      {children} {optional && <span className="font-normal text-ink-muted">({optional})</span>}
    </legend>
  )
}

/** Grup chip dengan fieldset dan legend (PRD 10). multi: chip ganda. clearable: chip tunggal yang bisa dibatalkan. */
export function ChipGroup({
  id,
  legend,
  optional,
  options,
  value,
  onChange,
  onToggle,
  multi,
  clearable,
  error,
}: {
  id: string
  legend: string
  optional?: string
  options: string[]
  value: string | string[]
  onChange: (v: string | string[]) => void
  /** Chip ganda: dipanggil dengan opsi yang di-toggle, induk menghitung dari state terbaru. */
  onToggle?: (option: string) => void
  multi?: boolean
  clearable?: boolean
  error?: string
}) {
  const errId = `${id}-err`
  return (
    <fieldset className="m-0 flex min-w-0 flex-col border-0 p-0" aria-describedby={error ? errId : undefined}>
      <Legend optional={optional}>{legend}</Legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map((o, i) => {
          const on = multi ? (value as string[]).includes(o) : value === o
          return (
            <Chip
              key={o}
              id={i === 0 ? id : undefined}
              pressed={on}
              aria-invalid={error ? true : undefined}
              onClick={() => {
                if (multi && onToggle) onToggle(o)
                else if (multi) {
                  const cur = value as string[]
                  onChange(on ? cur.filter((x) => x !== o) : [...cur, o])
                } else onChange(on && clearable ? '' : o)
              }}
            >
              {o}
            </Chip>
          )
        })}
      </div>
      {error && (
        <div className="mt-3">
          <ErrorText id={errId}>{error}</ErrorText>
        </div>
      )}
    </fieldset>
  )
}

export function TextField({
  id,
  label,
  value,
  onChange,
  error,
  type = 'text',
  placeholder,
  autoComplete,
  optional,
}: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  error?: string
  type?: string
  placeholder?: string
  autoComplete?: string
  optional?: string
}) {
  const errId = `${id}-err`
  return (
    <div className="flex min-w-0 flex-col gap-3">
      <label htmlFor={id} className="text-[15px] font-medium text-ink">
        {label} {optional && <span className="font-normal text-ink-muted">({optional})</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : undefined}
        className={inputClass}
      />
      <ErrorText id={errId}>{error}</ErrorText>
    </div>
  )
}

export function StepHeading({ eyebrow, title, headingRef }: { eyebrow: string; title: string; headingRef: React.Ref<HTMLHeadingElement> }) {
  return (
    <div className="flex flex-col gap-2.5">
      <span className="t-eyebrow text-ink-muted">{eyebrow}</span>
      <h2 ref={headingRef} tabIndex={-1} className="font-display text-[34px] leading-[1.12] font-normal outline-none lg:text-[48px] lg:leading-[1.1] lg:font-light">
        {title}
      </h2>
    </div>
  )
}
