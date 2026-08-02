import { useEffect, useMemo } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { PageHero } from '@/components/PageHero'
import { PersonalConstraintsStep } from '@/components/PersonalConstraintsStep'
import { PriorityCard } from '@/components/PriorityCard'
import { priorityElements } from '@/data/elements'
import { jobs } from '@/data/jobs'
import { questions } from '@/data/questions'
import { useJobSelectionStore } from '@/hooks/useJobSelectionStore'
import { usePriorityStore } from '@/hooks/usePriorityStore'
import { useQuestionnaireStore } from '@/hooks/useQuestionnaireStore'
import {
  calculateElementScores,
  getDefaultPriorities,
} from '@/lib/elementScoring'
import { cn } from '@/lib/utils'
import type { CityFitElement } from '@/types/questionnaire'

const requiredPriorityCount = 4

type PriorityFallbackProps = {
  title: string
  description: string
  actionLabel: string
  onAction: () => void
}

function PriorityFallback({
  title,
  description,
  actionLabel,
  onAction,
}: PriorityFallbackProps) {
  return (
    <section aria-labelledby="priority-access-title">
      <PageHero
        description={description}
        eyebrow="Priority Confirmation"
        title={title}
        titleId="priority-access-title"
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

export function PriorityConfirmationPage() {
  const navigate = useNavigate()
  const selectedJobIds = useJobSelectionStore((state) => state.selectedJobIds)
  const answers = useQuestionnaireStore((state) => state.answers)
  const riskElement = useQuestionnaireStore((state) => state.riskElement)
  const riskTreatment = useQuestionnaireStore((state) => state.riskTreatment)
  const setCurrentQuestionIndex = useQuestionnaireStore(
    (state) => state.setCurrentQuestionIndex,
  )
  const selectedPriorities = usePriorityStore(
    (state) => state.selectedPriorities,
  )
  const hasInitialized = usePriorityStore((state) => state.hasInitialized)
  const initializePriorities = usePriorityStore(
    (state) => state.initializePriorities,
  )
  const setSelectedPriorities = usePriorityStore(
    (state) => state.setSelectedPriorities,
  )
  const togglePriority = usePriorityStore((state) => state.togglePriority)
  const priorityStep = usePriorityStore((state) => state.priorityStep)
  const setPriorityStep = usePriorityStore((state) => state.setPriorityStep)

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
  const hasCompletedQuestionnaire =
    completedQuestionCount === questions.length &&
    riskElement !== null &&
    riskTreatment !== null

  const calculatedScores = useMemo(
    () => calculateElementScores(answers, questions),
    [answers],
  )
  const defaultPriorities = useMemo(
    () => getDefaultPriorities(calculatedScores, requiredPriorityCount),
    [calculatedScores],
  )

  useEffect(() => {
    if (selectedJobCount >= 2 && hasCompletedQuestionnaire) {
      initializePriorities(calculatedScores)
    }
  }, [
    calculatedScores,
    hasCompletedQuestionnaire,
    initializePriorities,
    selectedJobCount,
  ])

  if (selectedJobCount < 2) {
    return (
      <PriorityFallback
        actionLabel="Back to Job Comparison"
        description="Priority Confirmation requires at least two selected job opportunities."
        onAction={() => navigate('/jobs')}
        title="Select at least two jobs first"
      />
    )
  }

  if (completedQuestionCount < questions.length) {
    return (
      <PriorityFallback
        actionLabel="Back to Questionnaire"
        description={`You have completed ${completedQuestionCount} of ${questions.length} questions. Finish the questionnaire before confirming priorities.`}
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
      <PriorityFallback
        actionLabel="Back to Question 4"
        description="Complete the Question 4 risk follow-up before confirming priorities."
        onAction={() => {
          setCurrentQuestionIndex(3)
          navigate('/questionnaire')
        }}
        title="Choose how City Fit should handle your risk"
      />
    )
  }

  const activePriorities = hasInitialized
    ? selectedPriorities
    : defaultPriorities
  const hasRequiredPriorities =
    activePriorities.length === requiredPriorityCount

  function handleToggle(element: CityFitElement) {
    if (!hasInitialized) initializePriorities(calculatedScores)
    togglePriority(element)
  }

  function handleContinueToConstraints() {
    if (!hasRequiredPriorities) return

    setSelectedPriorities(activePriorities)
    setPriorityStep(2)
  }

  if (priorityStep === 2 && hasRequiredPriorities) {
    return (
      <PersonalConstraintsStep
        onBack={() => setPriorityStep(1)}
        onContinue={() => navigate('/city-type')}
      />
    )
  }

  return (
    <section aria-labelledby="priority-confirmation-title">
      <PageHero
        description="Your questionnaire results preselect four priorities. Adjust the selection if needed, then confirm exactly four."
        eyebrow="Priority Confirmation · Step 1 of 2"
        title="Confirm what matters most"
        titleId="priority-confirmation-title"
      />

      <div className="mt-8 flex items-end justify-between gap-4">
        <div>
          <h2 className="font-semibold">Your City Fit Elements</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Raw questionnaire scores only. Priority bonuses are applied later.
          </p>
        </div>
        <p
          aria-live="polite"
          className="shrink-0 text-sm font-medium text-muted-foreground"
        >
          {activePriorities.length} of {requiredPriorityCount} selected
        </p>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {priorityElements.map((element) => {
          const isSelected = activePriorities.includes(element.id)
          const isDisabled =
            !isSelected && activePriorities.length >= requiredPriorityCount

          return (
            <PriorityCard
              element={element}
              isDisabled={isDisabled}
              isSelected={isSelected}
              key={element.id}
              onToggle={handleToggle}
              score={calculatedScores[element.id]}
            />
          )
        })}
      </div>

      <nav
        aria-label="Priority confirmation navigation"
        className="mt-10 flex items-center justify-between gap-4 border-t pt-6"
      >
        <button
          className="inline-flex h-10 items-center justify-center gap-2 rounded-md border bg-background px-4 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onClick={() => navigate('/questionnaire')}
          type="button"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back
        </button>
        <button
          className={cn(
            'inline-flex h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            hasRequiredPriorities
              ? 'bg-primary text-primary-foreground hover:bg-primary/90'
              : 'cursor-not-allowed bg-muted text-muted-foreground',
          )}
          disabled={!hasRequiredPriorities}
          onClick={handleContinueToConstraints}
          type="button"
        >
          Continue to Practical Limits
          <ArrowRight aria-hidden="true" className="size-4" />
        </button>
      </nav>
    </section>
  )
}
