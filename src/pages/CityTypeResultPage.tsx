import { useEffect, useMemo } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { ElementScoreBar } from '@/components/ElementScoreBar'
import { PageHero } from '@/components/PageHero'
import { priorityElements } from '@/data/elements'
import { questions } from '@/data/questions'
import { useCityTypeStore } from '@/hooks/useCityTypeStore'
import { useJobSelectionStore } from '@/hooks/useJobSelectionStore'
import { usePriorityStore } from '@/hooks/usePriorityStore'
import { useQuestionnaireStore } from '@/hooks/useQuestionnaireStore'
import {
  applyPriorityBonus,
  determineCityType,
} from '@/lib/cityTypeScoring'
import { useOpportunities } from '@/hooks/useOpportunities'
import { getElementCopy } from '@/i18n/domain'
import { useTranslation } from '@/i18n/useTranslation'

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
  const { t } = useTranslation()

  return (
    <section aria-labelledby="city-type-access-title">
      <PageHero
        description={description}
        eyebrow={t('cityType.eyebrow')}
        title={title}
        titleId="city-type-access-title"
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
        actionLabel={t(`cityFit.back.${mode}`)}
        description={t('questionnaire.access.description')}
        onAction={() => navigate('/jobs')}
        title={t('questionnaire.access.title')}
      />
    )
  }

  if (completedQuestionCount < questions.length) {
    return (
      <CityTypeFallback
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
      <CityTypeFallback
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

  if (!hasFourPriorities || !hasAvailableRawScores) {
    return (
      <CityTypeFallback
        actionLabel={t('fallback.backPriorities')}
        description={t('fallback.priorities.description')}
        onAction={() => {
          setPriorityStep(1)
          navigate('/priorities')
        }}
        title={t('fallback.priorities.title')}
      />
    )
  }

  if (!hasCompletedConstraints) {
    return (
      <CityTypeFallback
        actionLabel={t('fallback.backConstraints')}
        description={t('fallback.constraints.description')}
        onAction={() => {
          setPriorityStep(2)
          navigate('/priorities')
        }}
        title={t('fallback.constraints.title')}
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
      <div className="cf-surface relative overflow-hidden p-7 sm:p-10 lg:p-12">
      <div aria-hidden="true" className="absolute -right-20 -top-24 size-64 rounded-full bg-primary/[0.07] blur-3xl" />
      <p className="cf-eyebrow relative">
        {t('cityType.profile')}
      </p>
      <h1
        className="relative mt-4 max-w-3xl text-4xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl"
        id="city-type-title"
      >
        {t(
          `cityType.${cityTypeResult.cityTypeId}.name`,
          undefined,
          cityTypeResult.name,
        )}
      </h1>
      <p className="relative mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
        {t(
          `cityType.${cityTypeResult.cityTypeId}.description`,
          undefined,
          cityTypeResult.description,
        )}
      </p>

      <p className="relative mt-8 max-w-3xl rounded-xl border border-border/70 bg-background/60 p-4 text-sm leading-6 text-muted-foreground">
        {t('cityType.disclaimer')}
      </p>
      </div>

      <section aria-labelledby="strongest-elements-title" className="mt-12">
        <h2 className="cf-section-title" id="strongest-elements-title">
          {t('cityType.strongest')}
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {topElementDefinitions.map(
            (element) =>
              element && (
                <div className="cf-surface p-6" key={element.id}>
                  <p className="text-lg font-semibold tracking-[-0.02em]">
                    {getElementCopy(element, t).displayName}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    {getElementCopy(element, t).description}
                  </p>
                </div>
              ),
          )}
        </div>
      </section>

      <section aria-labelledby="score-breakdown-title" className="mt-12">
        <div>
          <h2 className="cf-section-title" id="score-breakdown-title">
            {t('cityType.scores')}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {t('cityType.scoreDescription')}
          </p>
        </div>
        <div className="cf-surface mt-5 grid gap-3 p-5 sm:p-6">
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
        {t('cityType.nextDescription')}
      </p>

      <nav
        aria-label={t('cityType.eyebrow')}
        className="cf-navigation"
      >
        <button
          className="cf-secondary-action"
          onClick={() => {
            setPriorityStep(2)
            navigate('/priorities')
          }}
          type="button"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          {t('common.back')}
        </button>
        <button
          className="cf-primary-action"
          onClick={() => navigate('/matching')}
          type="button"
        >
          {t('cityType.match')}
          <ArrowRight aria-hidden="true" className="size-4" />
        </button>
      </nav>
    </section>
  )
}
