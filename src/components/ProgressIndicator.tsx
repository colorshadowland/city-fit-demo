import type { FlowStep } from '@/data/navigation'
import { useTranslation } from '@/i18n/useTranslation'

type ProgressIndicatorProps = {
  currentIndex: number
  steps: FlowStep[]
}

export function ProgressIndicator({
  currentIndex,
  steps,
}: ProgressIndicatorProps) {
  const currentStep = steps[currentIndex]
  const progress = ((currentIndex + 1) / steps.length) * 100
  const { t } = useTranslation()
  const current = String(currentIndex + 1).padStart(2, '0')
  const total = String(steps.length).padStart(2, '0')
  const currentTitle = t(currentStep.titleKey)

  return (
    <div className="border-b bg-muted/30">
      <div className="mx-auto w-full max-w-3xl px-6 py-3">
        <div className="mb-2 flex items-center justify-between gap-4 text-xs text-muted-foreground">
          <span>
            {t('progress.visible', { current, total })}
          </span>
          <span className="truncate">{currentTitle}</span>
        </div>
        <div
          aria-label={t('progress.aria', {
            current: currentIndex + 1,
            total: steps.length,
            title: currentTitle,
          })}
          aria-valuemax={steps.length}
          aria-valuemin={1}
          aria-valuenow={currentIndex + 1}
          className="h-1.5 overflow-hidden rounded-full bg-border"
          role="progressbar"
        >
          <div
            className="h-full rounded-full bg-foreground"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  )
}
