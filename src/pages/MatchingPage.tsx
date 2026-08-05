import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, Sparkles } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { PageHero } from '@/components/PageHero'
import { destinationCities } from '@/data/destinationCities'
import { questions } from '@/data/questions'
import { useCityTypeStore } from '@/hooks/useCityTypeStore'
import { useJobSelectionStore } from '@/hooks/useJobSelectionStore'
import { useMatchingStore } from '@/hooks/useMatchingStore'
import { usePriorityStore } from '@/hooks/usePriorityStore'
import { useQuestionnaireStore } from '@/hooks/useQuestionnaireStore'
import { rankDestinationCities } from '@/lib/matching'
import type { MatchingInput } from '@/types/matching'
import { useOpportunities } from '@/hooks/useOpportunities'
import { useTranslation } from '@/i18n/useTranslation'

const matchingMessageKeys = [
  'matching.message.1',
  'matching.message.2',
  'matching.message.3',
  'matching.message.4',
] as const

type MatchingFallbackProps = {
  title: string
  description: string
  actionLabel: string
  onAction: () => void
}

function MatchingFallback({
  title,
  description,
  actionLabel,
  onAction,
}: MatchingFallbackProps) {
  const { t } = useTranslation()

  return (
    <section aria-labelledby="matching-access-title">
      <PageHero
        description={description}
        eyebrow={t('matching.eyebrow')}
        title={title}
        titleId="matching-access-title"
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

export function MatchingPage() {
  const navigate = useNavigate()
  const reduceMotion = useReducedMotion()
  const [messageIndex, setMessageIndex] = useState(0)
  const [matchingError, setMatchingError] = useState<string | null>(null)
  const hasStartedRef = useRef(false)
  const isActiveRef = useRef(false)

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
  const finalElementScores = useCityTypeStore(
    (state) => state.finalElementScores,
  )
  const cityTypeId = useCityTypeStore((state) => state.cityTypeId)
  const resetMatching = useMatchingStore((state) => state.resetMatching)
  const startMatching = useMatchingStore((state) => state.startMatching)
  const completeMatching = useMatchingStore(
    (state) => state.completeMatching,
  )
  const { opportunities, userType } = useOpportunities()
  const { t } = useTranslation()
  const mode = userType === 'internal' ? 'internal' : 'external'

  const selectedJobs = useMemo(
    () => opportunities.filter((job) => selectedJobIds.includes(job.id)),
    [opportunities, selectedJobIds],
  )
  const completedQuestionCount = questions.filter((question) => {
    const answer = answers[question.id]

    return question.options.some((option) => option.id === answer?.optionId)
  }).length
  const firstIncompleteQuestionIndex = questions.findIndex((question) => {
    const answer = answers[question.id]

    return !question.options.some((option) => option.id === answer?.optionId)
  })
  const hasFourPriorities =
    selectedPriorities.length === 4 &&
    new Set(selectedPriorities).size === selectedPriorities.length
  const hasRawElementScores =
    prioritiesInitialized &&
    Object.values(rawElementScores).every((score) => Number.isFinite(score))
  const hasCompletedConstraints =
    maxRentBurdenPercent !== null &&
    maxCommuteMinutes !== null &&
    travelPreference !== null
  const hasFinalElementScores =
    finalElementScores !== null &&
    Object.values(finalElementScores).every((score) => Number.isFinite(score))

  const matchingInput = useMemo<MatchingInput | null>(() => {
    if (
      selectedJobs.length < 2 ||
      completedQuestionCount !== questions.length ||
      riskElement === null ||
      riskTreatment === null ||
      !hasFourPriorities ||
      !hasRawElementScores ||
      !hasCompletedConstraints ||
      !hasFinalElementScores ||
      finalElementScores === null ||
      cityTypeId === null ||
      maxRentBurdenPercent === null ||
      maxCommuteMinutes === null ||
      travelPreference === null
    ) {
      return null
    }

    return {
      selectedJobs,
      destinationCities,
      finalElementScores,
      selectedPriorities,
      constraints: {
        maxRentBurdenPercent,
        maxCommuteMinutes,
        travelPreference,
      },
      riskElement,
      riskTreatment,
    }
  }, [
    cityTypeId,
    completedQuestionCount,
    finalElementScores,
    hasCompletedConstraints,
    hasFinalElementScores,
    hasFourPriorities,
    hasRawElementScores,
    maxCommuteMinutes,
    maxRentBurdenPercent,
    riskElement,
    riskTreatment,
    selectedJobs,
    selectedPriorities,
    travelPreference,
  ])

  useEffect(() => {
    isActiveRef.current = true

    if (matchingInput && !hasStartedRef.current) {
      hasStartedRef.current = true
      resetMatching()
      startMatching(Date.now())

      try {
        const calculation = rankDestinationCities(matchingInput)

        matchingMessageKeys.slice(1).forEach((_, index) => {
          window.setTimeout(() => {
            if (isActiveRef.current) setMessageIndex(index + 1)
          }, (index + 1) * 500)
        })

        window.setTimeout(() => {
          if (!isActiveRef.current) return

          completeMatching(
            calculation.cityMatchResults,
            calculation.evaluatedScenarios,
          )
          navigate('/results', { replace: true })
        }, 2000)
      } catch {
        resetMatching()
        const errorMessage = t('matching.error.description')

        window.setTimeout(() => {
          if (isActiveRef.current) setMatchingError(errorMessage)
        }, 0)
      }
    }

    return () => {
      isActiveRef.current = false
    }
  }, [
    completeMatching,
    matchingInput,
    navigate,
    resetMatching,
    startMatching,
    t,
  ])

  if (selectedJobs.length < 2) {
    return (
      <MatchingFallback
        actionLabel={t(`cityFit.back.${mode}`)}
        description={t('questionnaire.access.description')}
        onAction={() => navigate('/jobs')}
        title={t('questionnaire.access.title')}
      />
    )
  }

  if (completedQuestionCount < questions.length) {
    return (
      <MatchingFallback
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
      <MatchingFallback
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

  if (!hasFourPriorities || !hasRawElementScores) {
    return (
      <MatchingFallback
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
      <MatchingFallback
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

  if (!hasFinalElementScores || cityTypeId === null) {
    return (
      <MatchingFallback
        actionLabel={t('matching.backCityType')}
        description={t('matching.cityType.description')}
        onAction={() => navigate('/city-type')}
        title={t('matching.cityType.title')}
      />
    )
  }

  if (matchingError) {
    return (
      <MatchingFallback
        actionLabel={t('matching.backCityType')}
        description={matchingError}
        onAction={() => navigate('/city-type')}
        title={t('matching.error.title')}
      />
    )
  }

  const progress = ((messageIndex + 1) / matchingMessageKeys.length) * 100

  return (
    <section
      aria-labelledby="matching-title"
      className="mx-auto max-w-2xl py-6 text-center sm:py-12"
    >
      <div className="mx-auto grid size-16 place-items-center rounded-2xl border border-primary/15 bg-primary/[0.065] text-primary shadow-[var(--shadow-2)]">
        <motion.div
          animate={reduceMotion ? undefined : { opacity: [0.65, 1, 0.65], scale: [0.96, 1.04, 0.96] }}
          transition={{ duration: 1.8, ease: 'easeInOut', repeat: Infinity }}
        >
          <Sparkles aria-hidden="true" className="size-7" />
        </motion.div>
      </div>
      <p className="cf-eyebrow mt-8">
        {t('matching.eyebrow')}
      </p>
      <h1
        className="mt-4 text-4xl font-semibold leading-tight tracking-[-0.05em] sm:text-5xl"
        id="matching-title"
      >
        {t('matching.title')}
      </h1>
      <div className="mt-10 min-h-16" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.p
            animate={{ opacity: 1, y: 0 }}
            className="text-lg font-medium text-foreground/85"
            exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
            initial={reduceMotion ? false : { opacity: 0, y: 4 }}
            key={`${matchingMessageKeys[messageIndex]}-${t(matchingMessageKeys[messageIndex])}`}
            transition={{ duration: reduceMotion ? 0 : 0.15 }}
          >
            {t(matchingMessageKeys[messageIndex])}
          </motion.p>
        </AnimatePresence>
      </div>
      <div
        aria-label={t('matching.progress')}
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={progress}
        className="mx-auto mt-5 h-1.5 max-w-lg overflow-hidden rounded-full bg-border/80"
        role="progressbar"
      >
        <motion.div
          animate={{ width: `${progress}%` }}
          className="h-full rounded-full bg-primary"
          transition={{
            duration: reduceMotion ? 0 : 0.25,
            ease: 'easeOut',
          }}
        />
      </div>
      <p className="mx-auto mt-6 max-w-lg text-xs leading-5 text-muted-foreground">
        {t('data.destination.notice')}
      </p>
    </section>
  )
}
