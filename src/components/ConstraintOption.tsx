import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

type ConstraintOptionProps<Value extends string | number> = {
  name: string
  value: Value
  label: string
  description?: string
  isSelected: boolean
  onSelect: (value: Value) => void
}

export function ConstraintOption<Value extends string | number>({
  name,
  value,
  label,
  description,
  isSelected,
  onSelect,
}: ConstraintOptionProps<Value>) {
  return (
    <label
      className={cn(
        'flex min-h-18 cursor-pointer items-start gap-3 rounded-xl border border-border/80 bg-card p-4 shadow-[var(--shadow-1)] transition-[transform,box-shadow,border-color,background-color] hover:-translate-y-0.5 hover:shadow-[var(--shadow-2)] focus-within:ring-3 focus-within:ring-ring/35 focus-within:ring-offset-2',
        isSelected && 'border-primary/70 bg-primary/[0.05] ring-2 ring-primary/20',
      )}
    >
      <input
        checked={isSelected}
        className="sr-only"
        name={name}
        onChange={() => onSelect(value)}
        type="radio"
        value={String(value)}
      />
      <span
        className={cn(
          'mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border transition-colors',
          isSelected && 'border-primary bg-primary text-primary-foreground',
        )}
      >
        {isSelected && <Check aria-hidden="true" className="size-3" />}
      </span>
      <span>
        <span className="block text-sm font-semibold leading-5">{label}</span>
        {description && (
          <span className="mt-1 block text-sm leading-6 text-muted-foreground">
            {description}
          </span>
        )}
      </span>
    </label>
  )
}
