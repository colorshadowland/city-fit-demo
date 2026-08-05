import type { RefObject } from 'react'
import {
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  Home,
  MapPin,
} from 'lucide-react'
import { formatFitReasons } from '@/lib/fitReasons'
import { formatAnnualSalary, formatMonthlyRent } from '@/lib/formatters'
import type { CityMatchResult } from '@/types/matching'
import {
  getCityName,
  getEmploymentTypeLabel,
  getJobCopy,
  getScenarioCopy,
} from '@/i18n/domain'
import { useTranslation } from '@/i18n/useTranslation'

type CityResultCardFrontProps = {
  actionRef: RefObject<HTMLButtonElement | null>
  result: CityMatchResult
  onShowBack: () => void
}

function getWarningCount(result: CityMatchResult) {
  const warningCount = new Set(
    [
      ...result.bestScenario.warnings,
      ...result.bestScenario.constraintViolations,
    ].map((warning) => warning.code),
  ).size

  return warningCount
}

export function CityResultCardFront({
  actionRef,
  result,
  onShowBack,
}: CityResultCardFrontProps) {
  const { bestScenario } = result
  const { jobContext, livingScenario } = bestScenario
  const { language, t } = useTranslation()
  const fitReasons = formatFitReasons(result, t)
  const warningCount = getWarningCount(result)
  const cityName = getCityName(
    result.destinationCityId,
    result.destinationCityName,
    t,
  )
  const jobCopy = getJobCopy(jobContext, t)
  const scenarioCopy = getScenarioCopy(livingScenario, t)

  return (
    <div className="flex h-full flex-col rounded-xl border bg-card p-5">
      <div className="flex items-start justify-between gap-4">
        <span className="rounded-full border bg-muted px-2.5 py-1 text-xs font-semibold">
          #{result.rank}
        </span>
        <div className="text-right">
          <p className="text-3xl font-semibold tracking-tight">
            {result.matchScore}%
          </p>
          <p className="text-xs text-muted-foreground">{t('result.match')}</p>
        </div>
      </div>

      <div className="mt-5 border-b pb-5">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {t('result.modeledDestination')}
        </p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight">
          {cityName}
        </h2>
      </div>

      <section className="mt-5" aria-label={t('result.selectedOpportunity')}>
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {t('result.selectedOpportunity')}
        </p>
        <h3 className="mt-2 font-semibold">{jobCopy.roleTitle}</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {jobCopy.companyName}
        </p>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex items-start gap-2">
            <MapPin
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-muted-foreground"
            />
            <div>
              <dt className="text-xs text-muted-foreground">
                {t(
                  jobContext.jobId.startsWith('jp-')
                    ? 'result.originalLocation.internal'
                    : 'result.originalLocation.external',
                )}
              </dt>
              <dd>{jobCopy.currentCity}</dd>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <BriefcaseBusiness
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-muted-foreground"
            />
            <div>
              <dt className="text-xs text-muted-foreground">
                {t('result.salaryEmployment')}
              </dt>
              <dd>
                {formatAnnualSalary(jobContext.annualSalary, language)} ·{' '}
                {getEmploymentTypeLabel(jobContext.employmentType, t)}
              </dd>
            </div>
          </div>
        </dl>
      </section>

      <section
        className="mt-6 rounded-lg bg-muted/50 p-4"
        aria-label={t('result.livingScenario')}
      >
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {t('result.livingScenario')}
        </p>
        <h3 className="mt-2 font-semibold">{scenarioCopy.areaName}</h3>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3 md:grid-cols-1">
          <div className="flex gap-2">
            <Clock3
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-muted-foreground"
            />
            <div>
              <dt className="text-xs text-muted-foreground">
                {t('result.commute')}
              </dt>
              <dd>{t('common.minutes', { count: livingScenario.commuteMinutes })}</dd>
            </div>
          </div>
          <div className="flex gap-2">
            <Home
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-muted-foreground"
            />
            <div>
              <dt className="text-xs text-muted-foreground">
                {t('result.monthlyRent')}
              </dt>
              <dd>{formatMonthlyRent(livingScenario.monthlyRent, language)}</dd>
            </div>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">
              {t('result.rentBurden')}
            </dt>
            <dd>
              {t('result.rentBurdenEstimated', {
                value: bestScenario.rentBurdenPercent,
              })}
            </dd>
          </div>
        </dl>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          {scenarioCopy.description}
        </p>
      </section>

      <section className="mt-6" aria-label={t('result.whyFits')}>
        <h3 className="font-semibold">{t('result.whyFits')}</h3>
        <ol className="mt-3 space-y-4">
          {fitReasons.map((reason) => (
            <li className="flex gap-2 text-sm" key={reason.element}>
              <CheckCircle2
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-muted-foreground"
              />
              <div>
                <p className="font-medium">
                  {reason.label}{' '}
                  <span className="font-normal text-muted-foreground">
                    · {reason.scenarioScore}/100
                  </span>
                </p>
                <p className="mt-1 leading-5 text-muted-foreground">
                  {reason.explanation}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-auto pt-6">
        <p className="border-t pt-4 text-sm text-muted-foreground">
          {t(
            warningCount === 0
              ? 'result.warning.none'
              : warningCount === 1
                ? 'result.warning.one'
                : 'result.warning.many',
            { count: warningCount },
          )}
        </p>
        <button
          aria-label={t('result.tradeoffsAria', { city: cityName })}
          className="mt-4 inline-flex h-10 w-full items-center justify-center rounded-md border bg-background px-4 text-sm font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onClick={onShowBack}
          ref={actionRef}
          type="button"
        >
          {t('result.tradeoffs')}
        </button>
      </div>
    </div>
  )
}
