import { BriefcaseBusiness, Clock3, Home, MapPin, Users } from 'lucide-react'
import type { CityMatchResult } from '@/types/matching'
import type { TrialDayDefinition } from '@/types/trial'
import {
  getCityName,
  getJobCopy,
  getScenarioCopy,
  getTrialCopy,
} from '@/i18n/domain'
import { useTranslation } from '@/i18n/useTranslation'

type RegistrationSummaryProps = {
  result: CityMatchResult
  trialDefinition: TrialDayDefinition
}

export function RegistrationSummary({
  result,
  trialDefinition,
}: RegistrationSummaryProps) {
  const scenario = result.bestScenario
  const { t } = useTranslation()
  const cityName = getCityName(
    result.destinationCityId,
    result.destinationCityName,
    t,
  )
  const jobCopy = getJobCopy(scenario.jobContext, t)
  const livingCopy = getScenarioCopy(scenario.livingScenario, t)
  const trialCopy = getTrialCopy(trialDefinition, t)

  return (
    <section
      aria-labelledby="registration-summary-title"
      className="rounded-xl border bg-card p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            {t('registration.summary.label')}
          </p>
          <h2
            className="mt-2 text-2xl font-semibold"
            id="registration-summary-title"
          >
            {trialCopy.title}
          </h2>
        </div>
        <span className="rounded-full border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
          {t('common.demoData')}
        </span>
      </div>

      <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
        <div className="flex gap-3 rounded-lg bg-muted/50 p-4">
          <MapPin aria-hidden="true" className="size-5 text-muted-foreground" />
          <div>
            <dt className="text-xs text-muted-foreground">
              {t('registration.destination')}
            </dt>
            <dd className="mt-1 font-medium">{cityName}</dd>
          </div>
        </div>
        <div className="flex gap-3 rounded-lg bg-muted/50 p-4">
          <BriefcaseBusiness
            aria-hidden="true"
            className="size-5 text-muted-foreground"
          />
          <div>
            <dt className="text-xs text-muted-foreground">
              {t('registration.selectedRole')}
            </dt>
            <dd className="mt-1 font-medium">{jobCopy.roleTitle}</dd>
          </div>
        </div>
        <div className="flex gap-3 rounded-lg bg-muted/50 p-4">
          <Home aria-hidden="true" className="size-5 text-muted-foreground" />
          <div>
            <dt className="text-xs text-muted-foreground">
              {t('registration.area')}
            </dt>
            <dd className="mt-1 font-medium">
              {livingCopy.areaName}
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
              <dt className="text-xs text-muted-foreground">
                {t('registration.duration')}
              </dt>
              <dd className="mt-1 font-medium">{trialDefinition.duration}</dd>
            </div>
          </div>
          <div className="flex gap-2">
            <Users
              aria-hidden="true"
              className="size-5 text-muted-foreground"
            />
            <div>
              <dt className="text-xs text-muted-foreground">
                {t('registration.capacity')}
              </dt>
              <dd className="mt-1 font-medium">
                {t('trial.capacityValue', { count: trialDefinition.capacity })}
              </dd>
            </div>
          </div>
        </div>
      </dl>
    </section>
  )
}
