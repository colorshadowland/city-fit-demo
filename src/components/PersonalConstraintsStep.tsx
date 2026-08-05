import { ArrowLeft, ArrowRight } from 'lucide-react'
import { ConstraintOption } from '@/components/ConstraintOption'
import { PageHero } from '@/components/PageHero'
import { usePriorityStore } from '@/hooks/usePriorityStore'
import { cn } from '@/lib/utils'
import type { TravelPreference } from '@/types/constraints'
import { useTranslation } from '@/i18n/useTranslation'

const rentBurdenOptions = [25, 30, 35, 40]
const commuteOptions = [30, 45, 60, 75]
const travelOptions: Array<{
  value: TravelPreference
  labelKey: string
}> = [
  {
    value: 'public_transport_preferred',
    labelKey: 'constraints.publicTransport',
  },
  {
    value: 'car_optional',
    labelKey: 'constraints.carOptional',
  },
  {
    value: 'car_acceptable',
    labelKey: 'constraints.carAcceptable',
  },
]

type PersonalConstraintsStepProps = {
  onBack: () => void
  onContinue: () => void
}

export function PersonalConstraintsStep({
  onBack,
  onContinue,
}: PersonalConstraintsStepProps) {
  const { t } = useTranslation()
  const maxRentBurdenPercent = usePriorityStore(
    (state) => state.maxRentBurdenPercent,
  )
  const maxCommuteMinutes = usePriorityStore(
    (state) => state.maxCommuteMinutes,
  )
  const travelPreference = usePriorityStore(
    (state) => state.travelPreference,
  )
  const setMaxRentBurdenPercent = usePriorityStore(
    (state) => state.setMaxRentBurdenPercent,
  )
  const setMaxCommuteMinutes = usePriorityStore(
    (state) => state.setMaxCommuteMinutes,
  )
  const setTravelPreference = usePriorityStore(
    (state) => state.setTravelPreference,
  )

  const completedConstraintCount = [
    maxRentBurdenPercent,
    maxCommuteMinutes,
    travelPreference,
  ].filter((value) => value !== null).length
  const hasCompletedConstraints = completedConstraintCount === 3

  return (
    <section aria-labelledby="personal-constraints-title">
      <PageHero
        description={t('constraints.description')}
        eyebrow={t('constraints.eyebrow')}
        title={t('constraints.title')}
        titleId="personal-constraints-title"
      />

      <p
        aria-live="polite"
        className="mt-6 text-sm font-medium text-muted-foreground"
      >
        {t('constraints.completed', { count: completedConstraintCount })}
      </p>

      <div className="mt-8 space-y-10">
        <fieldset>
          <legend className="font-semibold leading-6">
            {t('constraints.rentQuestion')}
          </legend>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {rentBurdenOptions.map((percent) => (
              <ConstraintOption
                isSelected={maxRentBurdenPercent === percent}
                key={percent}
                label={`${percent}%`}
                name="maximum-rent-burden"
                onSelect={setMaxRentBurdenPercent}
                value={percent}
              />
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-semibold leading-6">
            {t('constraints.commuteQuestion')}
          </legend>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {commuteOptions.map((minutes) => (
              <ConstraintOption
                isSelected={maxCommuteMinutes === minutes}
                key={minutes}
                label={t('common.minutes', { count: minutes })}
                name="maximum-commute"
                onSelect={setMaxCommuteMinutes}
                value={minutes}
              />
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-semibold leading-6">
            {t('constraints.carQuestion')}
          </legend>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {travelOptions.map((option) => (
              <ConstraintOption
                isSelected={travelPreference === option.value}
                key={option.value}
                label={t(option.labelKey)}
                name="travel-preference"
                onSelect={setTravelPreference}
                value={option.value}
              />
            ))}
          </div>
        </fieldset>
      </div>

      <nav
        aria-label={t('constraints.title')}
        className="mt-10 flex items-center justify-between gap-4 border-t pt-6"
      >
        <button
          className="inline-flex h-10 items-center justify-center gap-2 rounded-md border bg-background px-4 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onClick={onBack}
          type="button"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          {t('common.back')}
        </button>
        <button
          className={cn(
            'inline-flex h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            hasCompletedConstraints
              ? 'bg-primary text-primary-foreground hover:bg-primary/90'
              : 'cursor-not-allowed bg-muted text-muted-foreground',
          )}
          disabled={!hasCompletedConstraints}
          onClick={onContinue}
          type="button"
        >
          {t('constraints.continue')}
          <ArrowRight aria-hidden="true" className="size-4" />
        </button>
      </nav>
    </section>
  )
}
