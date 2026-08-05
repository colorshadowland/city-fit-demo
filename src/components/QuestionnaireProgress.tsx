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
    <div className="mb-10">
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-medium">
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
        className="h-2 overflow-hidden rounded-full bg-border"
        role="progressbar"
      >
        <div
          className="h-full rounded-full bg-primary"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}
import { useTranslation } from '@/i18n/useTranslation'
