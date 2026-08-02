import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { QuestionOption } from '@/types/questionnaire'

type AnswerOptionProps = {
  name: string
  option: QuestionOption
  isSelected: boolean
  onSelect: (option: QuestionOption) => void
}

export function AnswerOption({
  name,
  option,
  isSelected,
  onSelect,
}: AnswerOptionProps) {
  return (
    <label
      className={cn(
        'flex cursor-pointer items-center gap-4 rounded-lg border bg-card p-4 focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2',
        isSelected && 'border-primary ring-1 ring-primary',
      )}
    >
      <input
        checked={isSelected}
        className="sr-only"
        name={name}
        onChange={() => onSelect(option)}
        type="radio"
        value={option.id}
      />
      <span
        className={cn(
          'grid size-8 shrink-0 place-items-center rounded-full border text-sm font-semibold',
          isSelected
            ? 'border-primary bg-primary text-primary-foreground'
            : 'text-muted-foreground',
        )}
      >
        {isSelected ? <Check aria-hidden="true" className="size-4" /> : option.label}
      </span>
      <span className="text-base font-medium leading-6">{option.text}</span>
    </label>
  )
}
