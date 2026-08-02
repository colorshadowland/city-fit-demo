import { useEffect, useMemo } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { ElementScoreBar } from '@/components/ElementScoreBar'
import { PageHero } from '@/components/PageHero'
import { priorityElements } from '@/data/elements'
import { jobs } from '@/data/jobs'
import { questions } from '@/data/questions'
import { useCityTypeStore } from '@/hooks/useCityTypeStore'
import { useJobSelectionStore } from '@/hooks/useJobSelectionStore'
import { usePriorityStore } from '@/hooks/usePriorityStore'
import { useQuestionnaireStore } from '@/hooks/useQuestionnaireStore'
import {
  applyPriorityBonus,
  determineCityType,
} from '@/lib/cityTypeScoring'

type CityTypeFallbackProps = {
  title: string
  description: string
  actionLabel: string
  onAction: () => void
}

function CityTypeFallback({
  title,
  description,
  actionLabel,
  onAction,
}: CityTypeFallbackProps) {
  return (
    <section aria-labelledby="city-type-access-title">
      <PageHero
        description={description}
        eyebrow="City Type"
        title={title}
        titleId="city-type-access-title"
      />
      <button
        className="mt-8 inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        onClick={onAction}
        type="button"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        {actionLabel}
      </button>
    </section>
  )
}

export function CityTypeResultPage() {
  const navigate = useNavigate()
  const selectedJobIds = useJobSelectionStore((state) => state.selectedJobIds)
  const answers = useQuestionnaireStore((state) => state.answers)
  const riskElement = useQuestionnaireStore((state) => state.riskElement)
  const riskTreatment = useQuestionnaireStore((state) => state.riskTreatment)
  const setCurrentQuestionIndex = useQuestionnaireStore(
    (state) => state.setCurrentQuestionIndex,
  )
  const rawElementScores = usePriorityStore(
    (state) => state.rawElementScores,
  )
  const selectedPriorities = usePriorityStore(
    (state) => state.selectedPriorities,
  )
  const prioritiesInitialized = usePriorityStore(
    (state) => state.hasInitialized,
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
  const setCityTypeResult = useCityTypeStore(
    (state) => state.setCityTypeResult,
  )

  const selectedJobCount = jobs.filter((job) =>
    selectedJobIds.includes(job.id),
  ).length
  const completedQuestionCount = questions.filter((question) => {
    const answer = answers[question.id]

    return question.options.some((option) => option.id === answer?.optionId)
  }).length
  const firstIncompleteQuestionIndex = questions.findIndex((question) => {
    const answer = answers[question.id]

    return !question.options.some((option) => option.id === answer?.optionId)
  })
  const hasAvailableRawScores =
    prioritiesInitialized &&
    Object.values(rawElementScores).every((score) => Number.isFinite(score))
  const hasFourPriorities =
    selectedPriorities.length === 4 &&
    new Set(selectedPriorities).size === selectedPriorities.length
  const hasCompletedConstraints =
    maxRentBurdenPercent !== null &&
    maxCommuteMinutes !== null &&
    travelPreference !== null
  const hasAllPrerequisites =
    selectedJobCount >= 2 &&
    completedQuestionCount === questions.length &&
    riskElement !== null &&
    riskTreatment !== null &&
    hasFourPriorities &&
    hasAvailableRawScores &&
    hasCompletedConstraints

  const finalElementScores = useMemo(
    () =>
      hasAllPrerequisites
        ? applyPriorityBonus(rawElementScores, selectedPriorities)
        : null,
    [hasAllPrerequisites, rawElementScores, selectedPriorities],
  )
  const cityTypeResult = useMemo(
    () =>
      finalElementScores ? determineCityType(finalElementScores) : null,
    [finalElementScores],
  )

  useEffect(() => {
    if (cityTypeResult) setCityTypeResult(cityTypeResult)
  }, [cityTypeResult, setCityTypeResult])

  if (selectedJobCount < 2) {
    return (
      <CityTypeFallback
        actionLabel="Back to Job Comparison"
        description="Your City Fit preference profile requires at least two selected job opportunities."
        onAction={() => navigate('/jobs')}
        title="Select at least two jobs first"
      />
    )
  }

  if (completedQuestionCount < questions.length) {
    return (
      <CityTypeFallback
        actionLabel="Back to Questionnaire"
        description={`You have completed ${completedQuestionCount} of ${questions.length} questions. Finish the questionnaire before viewing a preference profile.`}
        onAction={() => {
          setCurrentQuestionIndex(Math.max(firstIncompleteQuestionIndex, 0))
          navigate('/questionnaire')
        }}
        title="Complete all six questions first"
      />
    )
  }

  if (riskElement === null || riskTreatment === null) {
    return (
      <CityTypeFallback
        actionLabel="Back to Question 4"
        description="Complete the Question 4 risk follow-up before viewing a preference profile."
        onAction={() => {
          setCurrentQuestionIndex(3)
          navigate('/questionnaire')
        }}
        title="Complete your risk preference"
      />
    )
  }

  if (!hasFourPriorities || !hasAvailableRawScores) {
    return (
      <CityTypeFallback
        actionLabel="Back to Priority Confirmation"
        description="Confirm exactly four priorities before viewing your City Fit preference profile."
        onAction={() => {
          setPriorityStep(1)
          navigate('/priorities')
        }}
        title="Confirm your priorities first"
      />
    )
  }

  if (!hasCompletedConstraints) {
    return (
      <CityTypeFallback
        actionLabel="Back to Personal Constraints"
        description="Complete all three practical limits before viewing your City Fit preference profile."
        onAction={() => {
          setPriorityStep(2)
          navigate('/priorities')
        }}
        title="Set your practical limits first"
      />
    )
  }

  if (!finalElementScores || !cityTypeResult) return null

  const maximumScore = Math.max(...Object.values(finalElementScores), 1)
  const topElementDefinitions = cityTypeResult.topElements.map((elementId) =>
    priorityElements.find((element) => element.id === elementId),
  )

  return (
    <section aria-labelledby="city-type-title">
      <p className="text-sm font-medium text-muted-foreground">
        Your City Fit preference profile
      </p>
      <h1
        className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
        id="city-type-title"
      >
        {cityTypeResult.name}
      </h1>
      <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
        {cityTypeResult.description}
      </p>

      <p className="mt-8 rounded-lg border bg-muted/30 p-4 text-sm leading-6 text-muted-foreground">
        This is a preference profile—not a diagnosis, personality test,
        destiny, or final recommendation. It will guide the next city
        comparison.
      </p>

      <section aria-labelledby="strongest-elements-title" className="mt-10">
        <h2 className="font-semibold" id="strongest-elements-title">
          Your two strongest Elements
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {topElementDefinitions.map(
            (element) =>
              element && (
                <div className="rounded-lg border bg-card p-4" key={element.id}>
                  <p className="font-semibold">{element.displayName}</p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    {element.description}
                  </p>
                </div>
              ),
          )}
        </div>
      </section>

      <section aria-labelledby="score-breakdown-title" className="mt-10">
        <div>
          <h2 className="font-semibold" id="score-breakdown-title">
            Final Element scores
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Questionnaire totals with the +2 confirmed-priority bonuses.
          </p>
        </div>
        <div className="mt-5 space-y-5 rounded-lg border bg-card p-5">
          {priorityElements.map((element) => (
            <ElementScoreBar
              element={element}
              isPriority={selectedPriorities.includes(element.id)}
              isTopElement={cityTypeResult.topElements.includes(element.id)}
              key={element.id}
              maximumScore={maximumScore}
              score={finalElementScores[element.id]}
            />
          ))}
        </div>
      </section>

      <p className="mt-8 text-sm leading-6 text-muted-foreground">
        This profile will guide how City Fit compares your options in the next
        step.
      </p>

      <nav
        aria-label="City Type navigation"
        className="mt-10 flex items-center justify-between gap-4 border-t pt-6"
      >
        <button
          className="inline-flex h-10 items-center justify-center gap-2 rounded-md border bg-background px-4 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onClick={() => {
            setPriorityStep(2)
            navigate('/priorities')
          }}
          type="button"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back
        </button>
        <button
          className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onClick={() => navigate('/matching')}
          type="button"
        >
          Match My Cities
          <ArrowRight aria-hidden="true" className="size-4" />
        </button>
      </nav>
    </section>
  )
}
