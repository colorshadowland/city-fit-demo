import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { PriorityElementDefinition } from '@/types/priority'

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
  return (
    <button
      aria-pressed={isSelected}
      className={cn(
        'flex h-full w-full flex-col rounded-lg border bg-card p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
        isSelected && 'border-primary bg-primary/5 ring-1 ring-primary',
        isDisabled && 'cursor-not-allowed opacity-45',
      )}
      disabled={isDisabled}
      onClick={() => onToggle(element.id)}
      type="button"
    >
      <div className="flex w-full items-start justify-between gap-4">
        <h2 className="font-semibold">{element.displayName}</h2>
        <span
          className={cn(
            'inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-1 text-xs font-medium',
            isSelected
              ? 'border-primary bg-primary text-primary-foreground'
              : 'text-muted-foreground',
          )}
        >
          {isSelected && <Check aria-hidden="true" className="size-3" />}
          {isSelected ? 'Selected' : 'Select'}
        </span>
      </div>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        {element.description}
      </p>
      <p className="mt-auto pt-5 text-sm">
        Questionnaire score: <strong>{score}</strong>
      </p>
    </button>
  )
}
