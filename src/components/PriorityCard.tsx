import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { PriorityElementDefinition } from '@/types/priority'
import { getElementCopy } from '@/i18n/domain'
import { useTranslation } from '@/i18n/useTranslation'

type PriorityCardProps = {
  element: PriorityElementDefinition
  score: number
  isSelected: boolean
  isDisabled: boolean
  onToggle: (elementId: PriorityElementDefinition['id']) => void
}

export function PriorityCard({
  element,
  score,
  isSelected,
  isDisabled,
  onToggle,
}: PriorityCardProps) {
  const { t } = useTranslation()
  const copy = getElementCopy(element, t)

  return (
    <button
      aria-pressed={isSelected}
      className={cn(
        'flex h-full w-full flex-col rounded-2xl border border-border/80 bg-card p-6 text-left shadow-[var(--shadow-1)] transition-[transform,box-shadow,border-color,background-color,opacity] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[var(--shadow-2)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/35 focus-visible:ring-offset-3',
        isSelected && 'border-primary/70 bg-primary/[0.05] ring-2 ring-primary/20',
        isDisabled && 'cursor-not-allowed opacity-45 hover:translate-y-0 hover:shadow-[var(--shadow-1)]',
      )}
      disabled={isDisabled}
      onClick={() => onToggle(element.id)}
      type="button"
    >
      <div className="flex w-full items-start justify-between gap-4">
        <h2 className="text-lg font-semibold tracking-[-0.02em]">
          {copy.displayName}
        </h2>
        <span
          className={cn(
            'inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[0.6875rem] font-semibold',
            isSelected
              ? 'border-primary bg-primary text-primary-foreground'
              : 'text-muted-foreground',
          )}
        >
          {isSelected && <Check aria-hidden="true" className="size-3" />}
          {isSelected ? t('common.selected') : t('common.select')}
        </span>
      </div>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        {copy.description}
      </p>
      <p className="mt-auto pt-6 text-xs font-medium text-muted-foreground">
        {t('priority.questionnaireScore', { score })}
      </p>
    </button>
  )
}
