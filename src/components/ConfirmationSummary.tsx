import { CheckCircle2 } from 'lucide-react'
import { formatDemoDate } from '@/lib/formatters'
import type { CityMatchResult } from '@/types/matching'
import type { DemoRegistration } from '@/types/registration'
import type { TrialDayDefinition } from '@/types/trial'

type ConfirmationSummaryProps = {
  registration: DemoRegistration
  result: CityMatchResult
  trialDefinition: TrialDayDefinition
}

export function ConfirmationSummary({
  registration,
  result,
  trialDefinition,
}: ConfirmationSummaryProps) {
  return (
    <section
      aria-labelledby="confirmation-summary-title"
      className="rounded-xl border bg-card p-6"
    >
      <div className="flex items-start gap-3">
        <CheckCircle2 aria-hidden="true" className="mt-0.5 size-6" />
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            Demo interest confirmed
          </p>
          <h2
            className="mt-1 text-2xl font-semibold"
            id="confirmation-summary-title"
          >
            {result.destinationCityName}
          </h2>
        </div>
      </div>

      <dl className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg bg-muted/50 p-4 sm:col-span-2">
          <dt className="text-xs text-muted-foreground">Trial Day</dt>
          <dd className="mt-1 font-medium">{trialDefinition.title}</dd>
        </div>
        <div className="rounded-lg bg-muted/50 p-4">
          <dt className="text-xs text-muted-foreground">Demo date</dt>
          <dd className="mt-1 font-medium">
            <time dateTime={registration.selectedDate}>
              {formatDemoDate(registration.selectedDate)}
            </time>
          </dd>
        </div>
        <div className="rounded-lg bg-muted/50 p-4">
          <dt className="text-xs text-muted-foreground">Participants</dt>
          <dd className="mt-1 font-medium">
            {registration.participants}{' '}
            {registration.participants === 1 ? 'person' : 'people'}
          </dd>
        </div>
        <div className="rounded-lg bg-muted/50 p-4 sm:col-span-2">
          <dt className="text-xs text-muted-foreground">Display name</dt>
          <dd className="mt-1 font-medium">{registration.displayName}</dd>
        </div>
      </dl>
    </section>
  )
}
