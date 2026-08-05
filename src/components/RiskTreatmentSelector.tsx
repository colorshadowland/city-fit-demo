import { Check } from 'lucide-react'
import { riskTreatmentOptions } from '@/data/questions'
import { useTranslation } from '@/i18n/useTranslation'
import { cn } from '@/lib/utils'
import type { RiskTreatment } from '@/types/questionnaire'

type RiskTreatmentSelectorProps = {
  value: RiskTreatment | null
  onChange: (treatment: RiskTreatment) => void
}

export function RiskTreatmentSelector({
  value,
  onChange,
}: RiskTreatmentSelectorProps) {
  const { t } = useTranslation()

  return (
    <div
      aria-labelledby="risk-treatment-title"
      className="mt-6 min-w-0 rounded-2xl border border-warning/25 bg-warning/[0.055] px-5 py-6 shadow-[var(--shadow-1)] min-[360px]:px-6 sm:p-7"
      role="radiogroup"
    >
      <h2
        className="w-full max-w-full break-words text-xl font-semibold leading-snug tracking-[-0.025em]"
        id="risk-treatment-title"
      >
        {t('questionnaire.risk.prompt')}
      </h2>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {riskTreatmentOptions.map((option) => {
          const isSelected = value === option.value

          return (
            <label
              className={cn(
                'min-w-0 cursor-pointer rounded-xl border border-border/80 bg-card p-5 transition-[transform,box-shadow,border-color,background-color] hover:-translate-y-0.5 hover:shadow-[var(--shadow-1)] focus-within:ring-3 focus-within:ring-ring/35 focus-within:ring-offset-2',
                isSelected && 'border-primary/70 bg-primary/[0.045] ring-2 ring-primary/20',
              )}
              key={option.value}
            >
              <input
                checked={isSelected}
                className="sr-only"
                name="risk-treatment"
                onChange={() => onChange(option.value)}
                type="radio"
                value={option.value}
              />
              <span className="flex items-center justify-between gap-3">
                <span className="font-semibold">
                  {t(`questionnaire.risk.${option.value}.label`)}
                </span>
                {isSelected && (
                  <span className="grid size-6 place-items-center rounded-full bg-primary text-primary-foreground">
                    <Check aria-hidden="true" className="size-3.5" />
                  </span>
                )}
              </span>
              <span className="mt-2 block min-w-0 break-words text-sm leading-6 text-muted-foreground">
                {t(`questionnaire.risk.${option.value}.description`)}
              </span>
            </label>
          )
        })}
      </div>
    </div>
  )
}
