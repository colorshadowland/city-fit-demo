import { ArrowLeft, ArrowRight } from 'lucide-react'
import { ConstraintOption } from '@/components/ConstraintOption'
import { PageHero } from '@/components/PageHero'
import { usePriorityStore } from '@/hooks/usePriorityStore'
import { cn } from '@/lib/utils'
import type { TravelPreference } from '@/types/constraints'

const rentBurdenOptions = [25, 30, 35, 40]
const commuteOptions = [30, 45, 60, 75]
const travelOptions: Array<{
  value: TravelPreference
  label: string
}> = [
  {
    value: 'public_transport_preferred',
    label: 'Public transport should cover most everyday needs',
  },
  {
    value: 'car_optional',
    label: 'Occasional car use is acceptable',
  },
  {
    value: 'car_acceptable',
    label: 'Regular car use is acceptable',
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
        description="These limits help City Fit identify unsuitable living scenarios and highlight important trade-offs."
        eyebrow="Priority Confirmation · Step 2 of 2"
        title="Set Your Practical Limits"
        titleId="personal-constraints-title"
      />

      <p
        aria-live="polite"
        className="cf-meta-badge mt-7"
      >
        {completedConstraintCount} of 3 limits selected
      </p>

      <div className="mt-8 space-y-5">
        <fieldset className="cf-surface p-6 sm:p-7">
          <legend className="px-1 text-lg font-semibold leading-7 tracking-[-0.02em]">
            What is the maximum share of your monthly take-home pay you would
            accept for rent?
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
            What is the longest one-way commute you would usually accept?
          </legend>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {commuteOptions.map((minutes) => (
              <ConstraintOption
                isSelected={maxCommuteMinutes === minutes}
                key={minutes}
                label={`${minutes} minutes`}
                name="maximum-commute"
                onSelect={setMaxCommuteMinutes}
                value={minutes}
              />
            ))}
          </div>
        </fieldset>

        <fieldset className="cf-surface p-6 sm:p-7">
          <legend className="px-1 text-lg font-semibold leading-7 tracking-[-0.02em]">
            How much would you accept depending on a car for everyday travel?
          </legend>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {travelOptions.map((option) => (
              <ConstraintOption
                isSelected={travelPreference === option.value}
                key={option.value}
                label={option.label}
                name="travel-preference"
                onSelect={setTravelPreference}
                value={option.value}
              />
            ))}
          </div>
        </fieldset>
      </div>

      <nav
        aria-label="Personal Constraints navigation"
        className="cf-navigation"
      >
        <button
          className="cf-secondary-action"
          onClick={onBack}
          type="button"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back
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
          Continue to City Type
          <ArrowRight aria-hidden="true" className="size-4" />
        </button>
      </nav>
    </section>
  )
}
