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
        'flex min-w-0 cursor-pointer items-center gap-4 rounded-xl border border-border/80 bg-background/65 p-4.5 transition-[transform,box-shadow,border-color,background-color] duration-200 ease-out hover:border-foreground/15 hover:bg-card hover:shadow-[var(--shadow-1)] focus-within:ring-3 focus-within:ring-ring/35 focus-within:ring-offset-2',
        isSelected && 'border-primary/70 bg-primary/[0.055] ring-2 ring-primary/20',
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
          'grid size-9 shrink-0 place-items-center rounded-full border text-sm font-semibold transition-colors',
          isSelected
            ? 'border-primary bg-primary text-primary-foreground'
            : 'text-muted-foreground',
        )}
      >
        {isSelected ? <Check aria-hidden="true" className="size-4" /> : option.label}
      </span>
      <span className="min-w-0 break-words text-[1.0625rem] font-medium leading-6 tracking-[-0.01em]">
        {option.text}
      </span>
    </label>
  )
}
