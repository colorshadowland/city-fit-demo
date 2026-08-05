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
        className="cf-meta-badge mt-7"
      >
        {t('constraints.completed', { count: completedConstraintCount })}
      </p>

      <div className="mt-8 space-y-5">
        <fieldset className="cf-surface p-6 sm:p-7">
          <legend className="px-1 text-lg font-semibold leading-7 tracking-[-0.02em]">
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

        <fieldset className="cf-surface p-6 sm:p-7">
          <legend className="px-1 text-lg font-semibold leading-7 tracking-[-0.02em]">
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

        <fieldset className="cf-surface p-6 sm:p-7">
          <legend className="px-1 text-lg font-semibold leading-7 tracking-[-0.02em]">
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
        className="cf-navigation"
      >
        <button
          className="cf-secondary-action"
          onClick={onBack}
          type="button"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          {t('common.back')}
        </button>
        <button
          className={cn(
            'cf-primary-action',
            !hasCompletedConstraints && 'cursor-not-allowed',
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
