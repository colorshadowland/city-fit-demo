import { CalendarDays, Clock3, Users } from 'lucide-react'
import { formatDemoDate } from '@/lib/formatters'
import type { TrialDayDefinition } from '@/types/trial'
import { getTrialCopy, getTrialPartnerLabel } from '@/i18n/domain'
import { useTranslation } from '@/i18n/useTranslation'

type TrialSummaryProps = {
  cityName: string
  trialDefinition: TrialDayDefinition
}

export function TrialSummary({
  cityName,
  trialDefinition,
}: TrialSummaryProps) {
  const { language, t } = useTranslation()
  const trialCopy = getTrialCopy(trialDefinition, t)

  return (
    <section
      aria-labelledby="trial-summary-title"
      className="rounded-xl border bg-card p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            {t('trial.preview', { city: cityName })}
          </p>
          <h2 className="mt-2 text-2xl font-semibold" id="trial-summary-title">
            {trialCopy.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
            {trialCopy.subtitle}
          </p>
        </div>
        <span className="rounded-full border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
          {t('common.demoData')}
        </span>
      </div>

      <dl className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="flex gap-3 rounded-lg bg-muted/50 p-4">
          <Clock3 aria-hidden="true" className="size-5 text-muted-foreground" />
          <div>
            <dt className="text-xs text-muted-foreground">
              {t('trial.duration')}
            </dt>
            <dd className="mt-1 font-medium">{trialDefinition.duration}</dd>
          </div>
        </div>
        <div className="flex gap-3 rounded-lg bg-muted/50 p-4">
          <Users aria-hidden="true" className="size-5 text-muted-foreground" />
          <div>
            <dt className="text-xs text-muted-foreground">
              {t('trial.capacity')}
            </dt>
            <dd className="mt-1 font-medium">
              {t('trial.capacityValue', { count: trialDefinition.capacity })}
            </dd>
          </div>
        </div>
      </dl>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div>
          <h3 className="flex items-center gap-2 text-sm font-semibold">
            <CalendarDays aria-hidden="true" className="size-4" />
            {t('trial.availableDates')}
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {trialDefinition.dates.map((date) => (
              <li key={date}>
                <time dateTime={date}>{formatDemoDate(date, language)}</time>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs leading-5 text-muted-foreground">
            {t('trial.datesNote')}
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold">{t('trial.partners')}</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {trialDefinition.partnerTypes.map((partnerType) => (
              <li
                className="rounded-full border px-2.5 py-1 text-xs text-muted-foreground"
                key={partnerType}
              >
                {getTrialPartnerLabel(partnerType, t)}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
