import { CheckCircle2, Users } from 'lucide-react'
import { participantOptions } from '@/lib/registration'
import { cn } from '@/lib/utils'
import { useTranslation } from '@/i18n/useTranslation'

type ParticipantSelectorProps = {
  capacity: number
  errorMessage?: string
  selectedCount: number | null
  onSelect: (count: number) => void
}

export function ParticipantSelector({
  capacity,
  errorMessage,
  selectedCount,
  onSelect,
}: ParticipantSelectorProps) {
  const { t } = useTranslation()

  return (
    <fieldset aria-describedby={errorMessage ? 'participants-error' : undefined}>
      <legend className="font-semibold">{t('registration.participants')}</legend>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        {t('registration.participantsHelp', { capacity })}
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {participantOptions.map((count) => {
          const selected = selectedCount === count

          return (
            <label
              className={cn(
                'flex min-h-14 cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold shadow-[var(--shadow-1)] transition-[transform,box-shadow,border-color,background-color]',
                'focus-within:ring-3 focus-within:ring-ring/35 focus-within:ring-offset-2',
                selected
                  ? 'border-primary/70 bg-primary/[0.055] text-primary ring-2 ring-primary/20'
                  : 'border-border/80 bg-card hover:-translate-y-0.5 hover:shadow-[var(--shadow-2)]',
              )}
              key={count}
            >
              <input
                checked={selected}
                className="sr-only"
                name="participant-count"
                onChange={() => onSelect(count)}
                type="radio"
                value={count}
              />
              <Users aria-hidden="true" className="size-4" />
              {count}
              {selected && (
                <CheckCircle2 aria-hidden="true" className="size-4" />
              )}
            </label>
          )
        })}
      </div>
      {errorMessage && (
        <p className="mt-2 text-sm text-destructive" id="participants-error">
          {errorMessage}
        </p>
      )}
    </fieldset>
  )
}
