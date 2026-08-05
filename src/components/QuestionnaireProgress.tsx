import { useTranslation } from '@/i18n/useTranslation'

type QuestionnaireProgressProps = {
  currentQuestion: number
  totalQuestions: number
}

export function QuestionnaireProgress({
  currentQuestion,
  totalQuestions,
}: QuestionnaireProgressProps) {
  const progress = (currentQuestion / totalQuestions) * 100
  const { t } = useTranslation()

  return (
    <div className="mb-8">
      <div className="mb-3 flex items-center justify-between text-sm">
        <span className="font-semibold text-foreground">
          {t('questionnaire.progress', {
            current: currentQuestion,
            total: totalQuestions,
          })}
        </span>
        <span className="text-muted-foreground">
          {t('questionnaire.label')}
        </span>
      </div>
      <div
        aria-label={t('questionnaire.progress', {
          current: currentQuestion,
          total: totalQuestions,
        })}
        aria-valuemax={totalQuestions}
        aria-valuemin={1}
        aria-valuenow={currentQuestion}
        className="h-1.5 overflow-hidden rounded-full bg-border/80"
        role="progressbar"
      >
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-300 ease-out motion-reduce:transition-none"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}
