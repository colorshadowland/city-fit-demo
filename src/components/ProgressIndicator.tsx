import type { FlowStep } from '@/data/navigation'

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

  return (
    <div className="border-b bg-muted/30">
      <div className="mx-auto w-full max-w-3xl px-6 py-3">
        <div className="mb-2 flex items-center justify-between gap-4 text-xs text-muted-foreground">
          <span>
            Step {currentIndex + 1} of {steps.length}
          </span>
          <span className="truncate">{currentStep.title}</span>
        </div>
        <div
          aria-label={`Step ${currentIndex + 1} of ${steps.length}: ${currentStep.title}`}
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
