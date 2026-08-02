import { CalendarDays, Clock3, Users } from 'lucide-react'
import { formatDemoDate } from '@/lib/formatters'
import type { TrialDayDefinition } from '@/types/trial'

type TrialSummaryProps = {
  cityName: string
  trialDefinition: TrialDayDefinition
}

export function TrialSummary({
  cityName,
  trialDefinition,
}: TrialSummaryProps) {
  return (
    <section
      aria-labelledby="trial-summary-title"
      className="rounded-xl border bg-card p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            {cityName} decision-support preview
          </p>
          <h2 className="mt-2 text-2xl font-semibold" id="trial-summary-title">
            {trialDefinition.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
            {trialDefinition.subtitle}
          </p>
        </div>
        <span className="rounded-full border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
          Demo data
        </span>
      </div>

      <dl className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="flex gap-3 rounded-lg bg-muted/50 p-4">
          <Clock3 aria-hidden="true" className="size-5 text-muted-foreground" />
          <div>
            <dt className="text-xs text-muted-foreground">Duration</dt>
            <dd className="mt-1 font-medium">{trialDefinition.duration}</dd>
          </div>
        </div>
        <div className="flex gap-3 rounded-lg bg-muted/50 p-4">
          <Users aria-hidden="true" className="size-5 text-muted-foreground" />
          <div>
            <dt className="text-xs text-muted-foreground">Demo capacity</dt>
            <dd className="mt-1 font-medium">
              {trialDefinition.capacity} people
            </dd>
          </div>
        </div>
      </dl>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div>
          <h3 className="flex items-center gap-2 text-sm font-semibold">
            <CalendarDays aria-hidden="true" className="size-4" />
            Available demo dates
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {trialDefinition.dates.map((date) => (
              <li key={date}>
                <time dateTime={date}>{formatDemoDate(date)}</time>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs leading-5 text-muted-foreground">
            Dates are informational only. Date selection is not available yet.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold">Fictional partner types</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {trialDefinition.partnerTypes.map((partnerType) => (
              <li
                className="rounded-full border px-2.5 py-1 text-xs text-muted-foreground"
                key={partnerType}
              >
                {partnerType}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
