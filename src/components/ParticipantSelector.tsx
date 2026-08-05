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
                'flex cursor-pointer items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium transition-colors',
                'focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2',
                selected
                  ? 'border-primary bg-primary/5'
                  : 'bg-card hover:bg-muted/50',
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
