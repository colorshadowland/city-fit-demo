import { cn } from '@/lib/utils'
import type { PriorityElementDefinition } from '@/types/priority'

type ElementScoreBarProps = {
  element: PriorityElementDefinition
  score: number
  maximumScore: number
  isPriority: boolean
  isTopElement: boolean
}

export function ElementScoreBar({
  element,
  score,
  maximumScore,
  isPriority,
  isTopElement,
}: ElementScoreBarProps) {
  const percentage = (score / maximumScore) * 100

  return (
    <div>
      <div className="flex items-center justify-between gap-4 text-sm">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-medium">{element.displayName}</span>
          {isTopElement && (
            <span className="rounded-full border px-2 py-0.5 text-xs text-muted-foreground">
              Strongest
            </span>
          )}
          {isPriority && (
            <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
              Priority +2
            </span>
          )}
        </div>
        <strong>{score}</strong>
      </div>
      <div
        aria-label={`${element.displayName}: ${score} points`}
        aria-valuemax={maximumScore}
        aria-valuemin={0}
        aria-valuenow={score}
        className="mt-2 h-2 overflow-hidden rounded-full bg-border"
        role="progressbar"
      >
        <div
          className={cn(
            'h-full rounded-full',
            isTopElement ? 'bg-primary' : 'bg-muted-foreground/60',
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}
