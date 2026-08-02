import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, Sparkles } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { PageHero } from '@/components/PageHero'
import { destinationCities, destinationDataNotice } from '@/data/destinationCities'
import { jobs } from '@/data/jobs'
import { questions } from '@/data/questions'
import { useCityTypeStore } from '@/hooks/useCityTypeStore'
import { useJobSelectionStore } from '@/hooks/useJobSelectionStore'
import { useMatchingStore } from '@/hooks/useMatchingStore'
import { usePriorityStore } from '@/hooks/usePriorityStore'
import { useQuestionnaireStore } from '@/hooks/useQuestionnaireStore'
import { rankDestinationCities } from '@/lib/matching'
import type { MatchingInput } from '@/types/matching'

const matchingMessages = [
  'Reading your priorities',
  'Comparing selected jobs and salary contexts',
  'Checking practical limits and trade-offs',
  'Building your Top 3',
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
  return (
    <section aria-labelledby="matching-access-title">
      <PageHero
        description={description}
        eyebrow="Matching"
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

  const selectedJobs = useMemo(
    () => jobs.filter((job) => selectedJobIds.includes(job.id)),
    [selectedJobIds],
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

        matchingMessages.slice(1).forEach((_, index) => {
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
      } catch (error) {
        resetMatching()
        const errorMessage =
          error instanceof Error
            ? error.message
            : 'The local matching calculation could not be completed.'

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
  ])

  if (selectedJobs.length < 2) {
    return (
      <MatchingFallback
        actionLabel="Back to Job Comparison"
        description="Matching requires at least two selected job opportunities."
        onAction={() => navigate('/jobs')}
        title="Select at least two jobs first"
      />
    )
  }

  if (completedQuestionCount < questions.length) {
    return (
      <MatchingFallback
        actionLabel="Back to Questionnaire"
        description={`You have completed ${completedQuestionCount} of ${questions.length} questions. Finish the questionnaire before matching.`}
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
      <MatchingFallback
        actionLabel="Back to Question 4"
        description="Complete the Question 4 risk follow-up before matching."
        onAction={() => {
          setCurrentQuestionIndex(3)
          navigate('/questionnaire')
        }}
        title="Complete your risk preference"
      />
    )
  }

  if (!hasFourPriorities || !hasRawElementScores) {
    return (
      <MatchingFallback
        actionLabel="Back to Priority Confirmation"
        description="Confirm exactly four priorities before matching."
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
      <MatchingFallback
        actionLabel="Back to Personal Constraints"
        description="Complete all three practical limits before matching."
        onAction={() => {
          setPriorityStep(2)
          navigate('/priorities')
        }}
        title="Set your practical limits first"
      />
    )
  }

  if (!hasFinalElementScores || cityTypeId === null) {
    return (
      <MatchingFallback
        actionLabel="Back to City Type"
        description="View your City Fit preference profile before starting matching."
        onAction={() => navigate('/city-type')}
        title="Complete your City Type first"
      />
    )
  }

  if (matchingError) {
    return (
      <MatchingFallback
        actionLabel="Back to City Type"
        description={matchingError}
        onAction={() => navigate('/city-type')}
        title="Matching could not be completed"
      />
    )
  }

  const progress = ((messageIndex + 1) / matchingMessages.length) * 100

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
      <p className="cf-eyebrow mt-8">Matching</p>
      <h1
        className="mt-4 text-4xl font-semibold leading-tight tracking-[-0.05em] sm:text-5xl"
        id="matching-title"
      >
        Finding your strongest city scenarios
      </h1>
      <div className="mt-10 min-h-16" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.p
            animate={{ opacity: 1, y: 0 }}
            className="text-lg font-medium text-foreground/85"
            exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
            initial={reduceMotion ? false : { opacity: 0, y: 4 }}
            key={matchingMessages[messageIndex]}
            transition={{ duration: reduceMotion ? 0 : 0.15 }}
          >
            {matchingMessages[messageIndex]}
          </motion.p>
        </AnimatePresence>
      </div>
      <div
        aria-label="Matching progress"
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
        {destinationDataNotice}
      </p>
    </section>
  )
}
