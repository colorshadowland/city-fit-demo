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
        'flex min-h-20 cursor-pointer items-center justify-between gap-4 rounded-xl border p-5 shadow-[var(--shadow-1)] transition-[transform,box-shadow,border-color,background-color]',
        'focus-within:ring-3 focus-within:ring-ring/35 focus-within:ring-offset-2',
        selected ? 'border-primary/70 bg-primary/[0.055] ring-2 ring-primary/20' : 'border-border/80 bg-card hover:-translate-y-0.5 hover:shadow-[var(--shadow-2)]',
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
        <CheckCircle2 aria-hidden="true" className="size-5 text-primary" />
      ) : (
        <span
          aria-hidden="true"
          className="size-5 rounded-full border border-muted-foreground/50"
        />
      )}
    </label>
  )
}
