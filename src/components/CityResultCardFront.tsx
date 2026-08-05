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
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-card p-6 shadow-[var(--shadow-2)]">
      <div className="flex items-start justify-between gap-4">
        <span className="grid size-10 place-items-center rounded-full border border-border/80 bg-muted text-sm font-semibold tabular-nums shadow-[var(--shadow-1)]">
          #{result.rank}
        </span>
        <div className="text-right">
          <p className="text-4xl font-semibold tracking-[-0.05em] text-primary tabular-nums">
            {result.matchScore}%
          </p>
          <p className="text-xs text-muted-foreground">{t('result.match')}</p>
        </div>
      </div>

      <div className="mt-6 border-b border-border/70 pb-6">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {t('result.modeledDestination')}
        </p>
        <h2 className="mt-2 text-4xl font-semibold tracking-[-0.05em]">
          {cityName}
        </h2>
      </div>

      <section className="mt-6" aria-label={t('result.selectedOpportunity')}>
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {t('result.selectedOpportunity')}
        </p>
        <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em]">
          {jobCopy.roleTitle}
        </h3>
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
        className="mt-6 rounded-xl border border-border/65 bg-muted/45 p-5"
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

      <section className="mt-7" aria-label={t('result.whyFits')}>
        <h3 className="text-lg font-semibold tracking-[-0.02em]">
          {t('result.whyFits')}
        </h3>
        <ol className="mt-3 space-y-4">
          {fitReasons.map((reason) => (
            <li className="flex gap-2 text-sm" key={reason.element}>
              <CheckCircle2
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-primary"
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
        <p className="border-t border-border/70 pt-5 text-sm font-medium text-muted-foreground">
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
          className="cf-secondary-action mt-4 w-full"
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
