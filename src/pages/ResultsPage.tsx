import { ArrowLeft, SlidersHorizontal } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { CityResultCard } from '@/components/CityResultCard'
import { PageHero } from '@/components/PageHero'
import { useMatchingStore } from '@/hooks/useMatchingStore'
import { usePriorityStore } from '@/hooks/usePriorityStore'
import { useQuestionnaireStore } from '@/hooks/useQuestionnaireStore'
import { generateHiddenRisks } from '@/lib/hiddenRisks'
import { hasValidResults } from '@/lib/resultValidation'
import type { HiddenRiskUserState } from '@/types/matching'

export function ResultsPage() {
  const navigate = useNavigate()
  const cityMatchResults = useMatchingStore(
    (state) => state.cityMatchResults,
  )
  const matchingStatus = useMatchingStore((state) => state.matchingStatus)
  const cardSideByResultId = useMatchingStore(
    (state) => state.cardSideByResultId,
  )
  const showResultCardFront = useMatchingStore(
    (state) => state.showResultCardFront,
  )
  const showResultCardBack = useMatchingStore(
    (state) => state.showResultCardBack,
  )
  const selectResult = useMatchingStore((state) => state.selectResult)
  const riskElement = useQuestionnaireStore((state) => state.riskElement)
  const riskTreatment = useQuestionnaireStore(
    (state) => state.riskTreatment,
  )
  const selectedPriorities = usePriorityStore(
    (state) => state.selectedPriorities,
  )
  const maxRentBurdenPercent = usePriorityStore(
    (state) => state.maxRentBurdenPercent,
  )
  const maxCommuteMinutes = usePriorityStore(
    (state) => state.maxCommuteMinutes,
  )
  const travelPreference = usePriorityStore(
    (state) => state.travelPreference,
  )
  const setPriorityStep = usePriorityStore((state) => state.setPriorityStep)
  const hiddenRiskUserState: HiddenRiskUserState | null =
    riskElement !== null &&
    riskTreatment !== null &&
    selectedPriorities.length === 4 &&
    new Set(selectedPriorities).size === selectedPriorities.length &&
    maxRentBurdenPercent !== null &&
    maxCommuteMinutes !== null &&
    travelPreference !== null
      ? {
          riskElement,
          riskTreatment,
          selectedPriorities,
          maxRentBurdenPercent,
          maxCommuteMinutes,
          travelPreference,
        }
      : null
  const resultsAreValid =
    hasValidResults(matchingStatus, cityMatchResults) &&
    hiddenRiskUserState !== null

  if (!resultsAreValid || hiddenRiskUserState === null) {
    return (
      <section aria-labelledby="results-access-title">
        <PageHero
          description="Complete City Type and run matching before viewing your three destination scenarios."
          eyebrow="Results"
          title="Your matching results are not ready"
          titleId="results-access-title"
        />
        <button
          className="mt-8 inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onClick={() => navigate('/city-type')}
          type="button"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back to City Type
        </button>
      </section>
    )
  }

  return (
    <section aria-labelledby="results-title">
      <div className="flex flex-col gap-5 border-b pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Results</p>
          <h1
            className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
            id="results-title"
          >
            Your Top 3 City Fit Scenarios
          </h1>
          <p className="mt-4 max-w-3xl leading-7 text-muted-foreground">
            These results compare your selected job opportunities with
            practical living scenarios in Fukuoka, Hiroshima, and Nagasaki.
          </p>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
            The highest score is a starting point. Review the trade-offs and
            choose the option that feels right for you.
          </p>
        </div>
        <span className="w-fit shrink-0 rounded-full border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
          Local deterministic demo data
        </span>
      </div>

      <div className="mt-8 grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
        {cityMatchResults.map((result) => {
          const resultId = result.bestScenario.evaluationId

          return (
            <CityResultCard
              cardSide={cardSideByResultId[resultId] ?? 'front'}
              hiddenRisks={generateHiddenRisks(
                result,
                hiddenRiskUserState,
              )}
              key={result.destinationCityId}
              onShowBack={() => showResultCardBack(resultId)}
              onShowFront={() => showResultCardFront(resultId)}
              onTrial={() => {
                selectResult(resultId, result.destinationCityId)
                navigate('/trial')
              }}
              result={result}
            />
          )
        })}
      </div>

      <nav
        aria-label="Results navigation"
        className="mt-10 flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between"
      >
        <button
          className="inline-flex h-10 items-center justify-center gap-2 rounded-md border bg-background px-4 text-sm font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onClick={() => navigate('/city-type')}
          type="button"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back to City Type
        </button>
        <button
          className="inline-flex h-10 items-center justify-center gap-2 rounded-md border bg-background px-4 text-sm font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onClick={() => {
            setPriorityStep(1)
            navigate('/priorities')
          }}
          type="button"
        >
          <SlidersHorizontal aria-hidden="true" className="size-4" />
          Adjust Priorities
        </button>
      </nav>
    </section>
  )
}
