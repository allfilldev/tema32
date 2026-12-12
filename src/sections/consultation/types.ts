import type { ConsultationAnswers } from '@/lib/types'

export type Step = 1 | 2 | 3 | 'review' | 'done'
export type Errors = Partial<Record<string, string>>
export type StepProps = {
  a: ConsultationAnswers
  set: <K extends keyof ConsultationAnswers>(k: K, v: ConsultationAnswers[K] | ((prev: ConsultationAnswers[K]) => ConsultationAnswers[K])) => void
  errors: Errors
  headingRef: React.Ref<HTMLHeadingElement>
}
