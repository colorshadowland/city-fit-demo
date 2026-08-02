import { BriefcaseBusiness, Clock3, Home, MapPin, Users } from 'lucide-react'
import type { CityMatchResult } from '@/types/matching'
import type { TrialDayDefinition } from '@/types/trial'

type RegistrationSummaryProps = {
  result: CityMatchResult
  trialDefinition: TrialDayDefinition
}

export function RegistrationSummary({
  result,
  trialDefinition,
}: RegistrationSummaryProps) {
  const scenario = result.bestScenario

  return (
    <section
      aria-labelledby="registration-summary-title"
      className="rounded-xl border bg-card p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            Selected City Fit Trial
          </p>
          <h2
            className="mt-2 text-2xl font-semibold"
            id="registration-summary-title"
          >
            {trialDefinition.title}
          </h2>
        </div>
        <span className="rounded-full border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
          Demo data
        </span>
      </div>

      <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
        <div className="flex gap-3 rounded-lg bg-muted/50 p-4">
          <MapPin aria-hidden="true" className="size-5 text-muted-foreground" />
          <div>
            <dt className="text-xs text-muted-foreground">Destination city</dt>
            <dd className="mt-1 font-medium">{result.destinationCityName}</dd>
          </div>
        </div>
        <div className="flex gap-3 rounded-lg bg-muted/50 p-4">
          <BriefcaseBusiness
            aria-hidden="true"
            className="size-5 text-muted-foreground"
          />
          <div>
            <dt className="text-xs text-muted-foreground">Selected role</dt>
            <dd className="mt-1 font-medium">{scenario.jobContext.roleTitle}</dd>
          </div>
        </div>
        <div className="flex gap-3 rounded-lg bg-muted/50 p-4">
          <Home aria-hidden="true" className="size-5 text-muted-foreground" />
          <div>
            <dt className="text-xs text-muted-foreground">
              Modeled residential area
            </dt>
            <dd className="mt-1 font-medium">
              {scenario.livingScenario.areaName}
            </dd>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 rounded-lg bg-muted/50 p-4">
          <div className="flex gap-2">
            <Clock3
              aria-hidden="true"
              className="size-5 text-muted-foreground"
            />
            <div>
              <dt className="text-xs text-muted-foreground">Duration</dt>
              <dd className="mt-1 font-medium">{trialDefinition.duration}</dd>
            </div>
          </div>
          <div className="flex gap-2">
            <Users
              aria-hidden="true"
              className="size-5 text-muted-foreground"
            />
            <div>
              <dt className="text-xs text-muted-foreground">Capacity</dt>
              <dd className="mt-1 font-medium">
                {trialDefinition.capacity} people
              </dd>
            </div>
          </div>
        </div>
      </dl>
    </section>
  )
}
