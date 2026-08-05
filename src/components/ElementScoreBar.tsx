import { cn } from '@/lib/utils'
import type { PriorityElementDefinition } from '@/types/priority'
import { getElementCopy } from '@/i18n/domain'
import { useTranslation } from '@/i18n/useTranslation'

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
  const { t } = useTranslation()
  const copy = getElementCopy(element, t)

  return (
    <div className="rounded-xl bg-muted/45 p-4">
      <div className="flex items-center justify-between gap-4 text-sm">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-medium">{copy.displayName}</span>
          {isTopElement && (
            <span className="rounded-full border border-primary/25 bg-primary/[0.055] px-2.5 py-0.5 text-xs font-medium text-primary">
              {t('cityType.strongestBadge')}
            </span>
          )}
          {isPriority && (
            <span className="rounded-full bg-background px-2.5 py-0.5 text-xs text-muted-foreground shadow-[var(--shadow-1)]">
              {t('cityType.priorityBonus')}
            </span>
          )}
        </div>
        <strong>{score}</strong>
      </div>
      <div
        aria-label={t('cityType.pointsAria', {
          element: copy.displayName,
          score,
        })}
        aria-valuemax={maximumScore}
        aria-valuemin={0}
        aria-valuenow={score}
        className="mt-3 h-2 overflow-hidden rounded-full bg-border/80"
        role="progressbar"
      >
        <div
          className={cn(
            'h-full rounded-full',
            'transition-[width] duration-500 ease-out motion-reduce:transition-none',
            isTopElement ? 'bg-primary' : 'bg-muted-foreground/45',
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}
