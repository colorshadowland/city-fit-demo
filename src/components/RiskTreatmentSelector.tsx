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
    <fieldset className="mt-8 border-t pt-8">
      <legend className="text-lg font-semibold">
        {t('questionnaire.risk.prompt')}
      </legend>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {riskTreatmentOptions.map((option) => {
          const isSelected = value === option.value

          return (
            <label
              className={cn(
                'cursor-pointer rounded-lg border bg-card p-4 focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2',
                isSelected && 'border-primary ring-1 ring-primary',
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
              <span className="mt-2 block text-sm leading-6 text-muted-foreground">
                {t(`questionnaire.risk.${option.value}.description`)}
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
