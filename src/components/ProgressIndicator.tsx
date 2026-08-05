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
    <div
      aria-label={t('progress.aria', {
        current: currentIndex + 1,
        total: steps.length,
        title: currentTitle,
      })}
      className="border-b border-border/70 bg-card/55"
    >
      <div className="mx-auto w-full max-w-[90rem] px-5 py-3 sm:px-8">
        <div className="mb-2.5 flex items-center justify-between gap-4 text-[0.6875rem] font-medium tracking-wide text-muted-foreground">
          <span className="tabular-nums">
            {t('progress.visible', { current, total })}
          </span>
          <span className="truncate text-foreground/75">{currentTitle}</span>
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
          className="h-1 overflow-hidden rounded-full bg-border/80"
          role="progressbar"
        >
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-500 ease-out motion-reduce:transition-none"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  )
}
