import { useEffect, useMemo } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { PageHero } from '@/components/PageHero'
import { PersonalConstraintsStep } from '@/components/PersonalConstraintsStep'
import { PriorityCard } from '@/components/PriorityCard'
import { priorityElements } from '@/data/elements'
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
import { useOpportunities } from '@/hooks/useOpportunities'
import { useTranslation } from '@/i18n/useTranslation'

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
  const { t } = useTranslation()

  return (
    <section aria-labelledby="priority-access-title">
      <PageHero
        description={description}
        eyebrow={t('nav.priorities.title')}
        title={title}
        titleId="priority-access-title"
      />
      <button
        className="cf-primary-action mt-8"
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
  const { opportunities, userType } = useOpportunities()
  const { t } = useTranslation()
  const mode = userType === 'internal' ? 'internal' : 'external'

  const selectedJobCount = opportunities.filter((job) =>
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
        actionLabel={t(`cityFit.back.${mode}`)}
        description={t('questionnaire.access.description')}
        onAction={() => navigate('/jobs')}
        title={t('questionnaire.access.title')}
      />
    )
  }

  if (completedQuestionCount < questions.length) {
    return (
      <PriorityFallback
        actionLabel={t('fallback.backQuestionnaire')}
        description={t('fallback.completedQuestions', {
          completed: completedQuestionCount,
          total: questions.length,
        })}
        onAction={() => {
          setCurrentQuestionIndex(Math.max(firstIncompleteQuestionIndex, 0))
          navigate('/questionnaire')
        }}
        title={t('fallback.completeQuestions.title')}
      />
    )
  }

  if (riskElement === null || riskTreatment === null) {
    return (
      <PriorityFallback
        actionLabel={t('fallback.backQuestion4')}
        description={t('fallback.risk.description')}
        onAction={() => {
          setCurrentQuestionIndex(3)
          navigate('/questionnaire')
        }}
        title={t('fallback.risk.title')}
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
        description={t('priority.description')}
        eyebrow={t('priority.eyebrow')}
        title={t('priority.title')}
        titleId="priority-confirmation-title"
      />

      <div className="mt-12 flex items-end justify-between gap-4">
        <div>
          <h2 className="cf-section-title">{t('priority.elements')}</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {t('priority.rawScores')}
          </p>
        </div>
        <p
          aria-live="polite"
          className="cf-meta-badge shrink-0"
        >
          {t('priority.selectedCount', {
            selected: activePriorities.length,
            required: requiredPriorityCount,
          })}
        </p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
        aria-label={t('nav.priorities.title')}
        className="cf-navigation"
      >
        <button
          className="cf-secondary-action"
          onClick={() => navigate('/questionnaire')}
          type="button"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          {t('common.back')}
        </button>
        <button
          className={cn(
            'cf-primary-action',
            !hasRequiredPriorities && 'cursor-not-allowed',
          )}
          disabled={!hasRequiredPriorities}
          onClick={handleContinueToConstraints}
          type="button"
        >
          {t('priority.continue')}
          <ArrowRight aria-hidden="true" className="size-4" />
        </button>
      </nav>
    </section>
  )
}
