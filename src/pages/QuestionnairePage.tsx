import { ArrowLeft, ArrowRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { PageHero } from '@/components/PageHero'
import { QuestionCard } from '@/components/QuestionCard'
import { QuestionnaireProgress } from '@/components/QuestionnaireProgress'
import { RiskTreatmentSelector } from '@/components/RiskTreatmentSelector'
import { questions } from '@/data/questions'
import { useJobSelectionStore } from '@/hooks/useJobSelectionStore'
import { usePriorityStore } from '@/hooks/usePriorityStore'
import { useQuestionnaireStore } from '@/hooks/useQuestionnaireStore'
import { cn } from '@/lib/utils'
import { useOpportunities } from '@/hooks/useOpportunities'
import { getQuestionCopy } from '@/i18n/domain'
import { useTranslation } from '@/i18n/useTranslation'

const minimumJobSelection = 2

export function QuestionnairePage() {
  const navigate = useNavigate()
  const reduceMotion = useReducedMotion()
  const selectedJobIds = useJobSelectionStore((state) => state.selectedJobIds)
  const answers = useQuestionnaireStore((state) => state.answers)
  const currentQuestionIndex = useQuestionnaireStore(
    (state) => state.currentQuestionIndex,
  )
  const riskTreatment = useQuestionnaireStore((state) => state.riskTreatment)
  const answerQuestion = useQuestionnaireStore((state) => state.answerQuestion)
  const setCurrentQuestionIndex = useQuestionnaireStore(
    (state) => state.setCurrentQuestionIndex,
  )
  const setRiskTreatment = useQuestionnaireStore(
    (state) => state.setRiskTreatment,
  )
  const setPriorityStep = usePriorityStore((state) => state.setPriorityStep)
  const { opportunities, userType } = useOpportunities()
  const { t } = useTranslation()

  const selectedJobCount = opportunities.filter((job) =>
    selectedJobIds.includes(job.id),
  ).length
  const mode = userType === 'internal' ? 'internal' : 'external'

  if (selectedJobCount < minimumJobSelection) {
    return (
      <section aria-labelledby="questionnaire-access-title">
        <PageHero
          description={t('questionnaire.access.description')}
          eyebrow={t('nav.questionnaire.title')}
          title={t('questionnaire.access.title')}
          titleId="questionnaire-access-title"
        />
        <Link
          className="cf-primary-action mt-8"
          to="/jobs"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          {t(`cityFit.back.${mode}`)}
        </Link>
      </section>
    )
  }

  const currentQuestion = questions[currentQuestionIndex]
  const localizedQuestion = getQuestionCopy(currentQuestion, t)
  const currentAnswer = answers[currentQuestion.id]
  const isRiskQuestion = currentQuestion.id === 'q4'
  const isLastQuestion = currentQuestionIndex === questions.length - 1
  const canContinue =
    currentAnswer !== undefined && (!isRiskQuestion || riskTreatment !== null)

  function handleBack() {
    if (currentQuestionIndex === 0) {
      navigate('/city-fit')
      return
    }

    setCurrentQuestionIndex(currentQuestionIndex - 1)
  }

  function handleNext() {
    if (!canContinue) return

    if (isLastQuestion) {
      setPriorityStep(1)
      navigate('/priorities')
      return
    }

    setCurrentQuestionIndex(currentQuestionIndex + 1)
  }

  return (
    <section aria-label={t('questionnaire.label')}>
      <QuestionnaireProgress
        currentQuestion={currentQuestionIndex + 1}
        totalQuestions={questions.length}
      />
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        key={currentQuestion.id}
        transition={{ duration: reduceMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
      >
        <QuestionCard
          onSelect={(option) => answerQuestion(currentQuestion.id, option)}
          question={localizedQuestion}
          selectedOptionId={currentAnswer?.optionId}
        />

        {isRiskQuestion && currentAnswer && (
          <RiskTreatmentSelector
            onChange={setRiskTreatment}
            value={riskTreatment}
          />
        )}
      </motion.div>

      <nav
        aria-label={t('questionnaire.label')}
        className="cf-navigation"
      >
        <button
          className="cf-secondary-action"
          onClick={handleBack}
          type="button"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          {t('common.back')}
        </button>
        <button
          className={cn(
            'cf-primary-action',
            !canContinue && 'cursor-not-allowed',
          )}
          disabled={!canContinue}
          onClick={handleNext}
          type="button"
        >
          {isLastQuestion ? t('questionnaire.calculate') : t('common.next')}
          <ArrowRight aria-hidden="true" className="size-4" />
        </button>
      </nav>
    </section>
  )
}
