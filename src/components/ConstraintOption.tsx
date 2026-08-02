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
        'flex cursor-pointer items-start gap-3 rounded-lg border bg-card p-4 focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2',
        isSelected && 'border-primary bg-primary/5 ring-1 ring-primary',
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
          'mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border',
          isSelected && 'border-primary bg-primary text-primary-foreground',
        )}
      >
        {isSelected && <Check aria-hidden="true" className="size-3" />}
      </span>
      <span>
        <span className="block text-sm font-medium">{label}</span>
        {description && (
          <span className="mt-1 block text-sm leading-6 text-muted-foreground">
            {description}
          </span>
        )}
      </span>
    </label>
  )
}
