import { CalendarDays, CheckCircle2 } from 'lucide-react'
import { formatDemoDate } from '@/lib/formatters'
import { cn } from '@/lib/utils'
import { useTranslation } from '@/i18n/useTranslation'

type DateOptionProps = {
  date: string
  name: string
  selected: boolean
  onSelect: (date: string) => void
}

export function DateOption({
  date,
  name,
  selected,
  onSelect,
}: DateOptionProps) {
  const { language } = useTranslation()

  return (
    <label
      className={cn(
        'flex cursor-pointer items-center justify-between gap-4 rounded-lg border p-4 transition-colors',
        'focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2',
        selected ? 'border-primary bg-primary/5' : 'bg-card hover:bg-muted/50',
      )}
    >
      <input
        checked={selected}
        className="sr-only"
        name={name}
        onChange={() => onSelect(date)}
        type="radio"
        value={date}
      />
      <span className="flex items-center gap-3">
        <CalendarDays
          aria-hidden="true"
          className="size-5 text-muted-foreground"
        />
        <time className="font-medium" dateTime={date}>
          {formatDemoDate(date, language)}
        </time>
      </span>
      {selected ? (
        <CheckCircle2 aria-hidden="true" className="size-5" />
      ) : (
        <span
          aria-hidden="true"
          className="size-5 rounded-full border border-muted-foreground/50"
        />
      )}
    </label>
  )
}
