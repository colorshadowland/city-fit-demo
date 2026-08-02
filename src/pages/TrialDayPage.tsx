import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  CircleAlert,
  MapPin,
  Route,
  WalletCards,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { TrialSummary } from '@/components/TrialSummary'
import { TrialTimeline } from '@/components/TrialTimeline'
import { Button } from '@/components/ui/button'
import { trialDataNotice, getTrialDayByCity } from '@/data/trialDays'
import { useCityTypeStore } from '@/hooks/useCityTypeStore'
import { useMatchingStore } from '@/hooks/useMatchingStore'
import { usePriorityStore } from '@/hooks/usePriorityStore'
import { useQuestionnaireStore } from '@/hooks/useQuestionnaireStore'
import { formatAnnualSalary, formatMonthlyRent } from '@/lib/formatters'
import { generateHiddenRisks } from '@/lib/hiddenRisks'
import { hasValidResults, isDestinationCityId } from '@/lib/resultValidation'
import {
  buildPersonalizedTrialItinerary,
  buildTrialAttentionPoints,
  getPriorityLabel,
} from '@/lib/trialDay'
import type { HiddenRiskUserState } from '@/types/matching'

function TrialAccessFallback({ onBack }: { onBack: () => void }) {
  return (
    <section aria-labelledby="trial-access-title">
      <p className="text-sm font-medium text-muted-foreground">Trial Day</p>
      <h1
        className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
        id="trial-access-title"
      >
        Choose a City Fit scenario first
      </h1>
      <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
        Open one of your result cards, review its trade-offs, and choose its
        City Fit Trial before continuing.
      </p>
      <Button className="mt-8" onClick={onBack} size="lg" type="button">
        <ArrowLeft aria-hidden="true" />
        Back to Top 3
      </Button>
    </section>
  )
}

export function TrialDayPage() {
  const navigate = useNavigate()
  const cityMatchResults = useMatchingStore(
    (state) => state.cityMatchResults,
  )
  const matchingStatus = useMatchingStore((state) => state.matchingStatus)
  const selectedResultId = useMatchingStore(
    (state) => state.selectedResultId,
  )
  const selectedDestinationCityId = useMatchingStore(
    (state) => state.selectedDestinationCityId,
  )
  const selectTrial = useMatchingStore((state) => state.selectTrial)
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
  const cityTypeTopElements = useCityTypeStore(
    (state) => state.cityTypeTopElements,
  )
  const finalElementScores = useCityTypeStore(
    (state) => state.finalElementScores,
  )

  const selectedResult = cityMatchResults.find(
    (result) => result.bestScenario.evaluationId === selectedResultId,
  )
  const destinationIsValid =
    selectedDestinationCityId !== null &&
    isDestinationCityId(selectedDestinationCityId)
  const trialDefinition = destinationIsValid
    ? getTrialDayByCity(selectedDestinationCityId)
    : null
  const hasFourPriorities =
    selectedPriorities.length === 4 &&
    new Set(selectedPriorities).size === selectedPriorities.length
  const hasValidCityTypeState =
    cityTypeTopElements !== null &&
    finalElementScores !== null &&
    Object.values(finalElementScores).every((score) => Number.isFinite(score))
  const hiddenRiskUserState: HiddenRiskUserState | null =
    riskElement !== null &&
    riskTreatment !== null &&
    hasFourPriorities &&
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
  const hasValidSelection =
    hasValidResults(matchingStatus, cityMatchResults) &&
    selectedResultId !== null &&
    destinationIsValid &&
    selectedResult !== undefined &&
    selectedResult.destinationCityId === selectedDestinationCityId &&
    selectedResult.bestScenario.destinationCityId ===
      selectedDestinationCityId &&
    trialDefinition !== null &&
    hiddenRiskUserState !== null &&
    hasValidCityTypeState

  if (
    !hasValidSelection ||
    !selectedResult ||
    !trialDefinition ||
    !hiddenRiskUserState ||
    !finalElementScores ||
    !cityTypeTopElements
  ) {
    return <TrialAccessFallback onBack={() => navigate('/results')} />
  }

  const scenario = selectedResult.bestScenario
  const itinerary = buildPersonalizedTrialItinerary(
    selectedPriorities,
    selectedResult,
    trialDefinition,
  )
  const hiddenRisks = generateHiddenRisks(
    selectedResult,
    hiddenRiskUserState,
  )
  const attentionPoints = buildTrialAttentionPoints(
    hiddenRisks,
    selectedResult,
  )

  return (
    <section aria-labelledby="trial-day-title">
      <div className="border-b pb-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-medium text-muted-foreground">
            {selectedResult.destinationCityName} City Fit Trial
          </p>
          <span className="rounded-full border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
            Fictional demo data
          </span>
        </div>
        <h1
          className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
          id="trial-day-title"
        >
          {trialDefinition.title}
        </h1>
        <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
          Test whether this recommended living scenario feels realistic before
          you make a decision. This is decision support—not tourism, booking,
          ticketing, a job interview, or a real event listing.
        </p>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground">
          {trialDataNotice}
        </p>
      </div>

      <div className="mt-8">
        <TrialSummary
          cityName={selectedResult.destinationCityName}
          trialDefinition={trialDefinition}
        />
      </div>

      <section aria-labelledby="scenario-summary-title" className="mt-10">
        <h2 className="text-xl font-semibold" id="scenario-summary-title">
          Scenario you are testing
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          The original job location is recruitment context. Your modeled
          destination is {selectedResult.destinationCityName}.
        </p>
        <dl className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border bg-card p-4 sm:col-span-2">
            <dt className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <MapPin aria-hidden="true" className="size-4" />
              Modeled destination
            </dt>
            <dd className="mt-2 text-lg font-semibold">
              {selectedResult.destinationCityName} ·{' '}
              {scenario.livingScenario.areaName}
            </dd>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {scenario.livingScenario.description}
            </p>
          </div>
          <div className="rounded-lg border bg-card p-4">
            <dt className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <BriefcaseBusiness aria-hidden="true" className="size-4" />
              Selected opportunity
            </dt>
            <dd className="mt-2 font-semibold">{scenario.jobContext.roleTitle}</dd>
            <p className="mt-1 text-sm text-muted-foreground">
              {scenario.jobContext.companyName}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Original job location: {scenario.jobContext.originalJobLocation}
            </p>
          </div>
          <div className="rounded-lg border bg-card p-4">
            <dt className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <WalletCards aria-hidden="true" className="size-4" />
              Salary and housing model
            </dt>
            <dd className="mt-2 font-semibold">
              {formatAnnualSalary(scenario.jobContext.annualSalary)} annually
            </dd>
            <p className="mt-1 text-sm text-muted-foreground">
              {formatMonthlyRent(scenario.livingScenario.monthlyRent)} monthly
              rent · {scenario.rentBurdenPercent}% burden
            </p>
          </div>
          <div className="rounded-lg border bg-card p-4 sm:col-span-2">
            <dt className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <Route aria-hidden="true" className="size-4" />
              One-way commute
            </dt>
            <dd className="mt-2 font-semibold">
              {scenario.livingScenario.commuteMinutes} minutes
            </dd>
          </div>
        </dl>
      </section>

      <section aria-labelledby="trial-priorities-title" className="mt-10">
        <h2 className="text-xl font-semibold" id="trial-priorities-title">
          Your four confirmed priorities
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          These priorities shape the activities and questions used during the
          day.
        </p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {selectedPriorities.map((priority) => (
            <li className="rounded-lg border bg-card p-4" key={priority}>
              <div className="flex items-center justify-between gap-3">
                <span className="font-medium">{getPriorityLabel(priority)}</span>
                <span className="text-sm font-semibold tabular-nums">
                  {finalElementScores[priority]}
                </span>
              </div>
              {cityTypeTopElements.includes(priority) && (
                <p className="mt-2 text-xs font-medium text-muted-foreground">
                  Strongest profile Element
                </p>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="attention-title"
        className="mt-10 rounded-xl border bg-muted/30 p-6"
      >
        <div className="flex items-start gap-3">
          <CircleAlert
            aria-hidden="true"
            className="mt-0.5 size-5 shrink-0 text-muted-foreground"
          />
          <div>
            <h2 className="text-xl font-semibold" id="attention-title">
              What to Pay Attention To
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Use these trade-offs from your selected result as active checks,
              not as automatic reasons to reject the city.
            </p>
          </div>
        </div>
        <ul className="mt-5 space-y-3">
          {attentionPoints.map((point) => (
            <li className="rounded-lg border bg-background p-4" key={point.id}>
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-medium">{point.title}</p>
                <span className="rounded-full border px-2 py-0.5 text-xs text-muted-foreground">
                  {getPriorityLabel(point.priorityTag)}
                </span>
              </div>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {point.prompt}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="timeline-title" className="mt-10">
        <h2 className="text-xl font-semibold" id="timeline-title">
          Trial Day timeline
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Six fictional stops connect the modeled scenario with your priorities
          and practical limits.
        </p>
        <div className="mt-6">
          <TrialTimeline
            confirmedPriorities={selectedPriorities}
            items={itinerary}
            topElements={cityTypeTopElements}
          />
        </div>
      </section>

      <nav
        aria-label="Trial Day navigation"
        className="mt-12 flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between"
      >
        <Button
          onClick={() => navigate('/results')}
          size="lg"
          type="button"
          variant="outline"
        >
          <ArrowLeft aria-hidden="true" />
          Back to Top 3
        </Button>
        <Button
          onClick={() => {
            selectTrial(trialDefinition.id)
            navigate('/registration')
          }}
          size="lg"
          type="button"
        >
          Check Dates and Join This Trial
          <ArrowRight aria-hidden="true" />
        </Button>
      </nav>
    </section>
  )
}
