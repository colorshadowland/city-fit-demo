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

type CityResultCardFrontProps = {
  actionRef: RefObject<HTMLButtonElement | null>
  result: CityMatchResult
  onShowBack: () => void
}

function getWarningSummary(result: CityMatchResult) {
  const warningCount = new Set(
    [
      ...result.bestScenario.warnings,
      ...result.bestScenario.constraintViolations,
    ].map((warning) => warning.code),
  ).size

  if (warningCount === 0) return 'No major warnings identified'
  if (warningCount === 1) return '1 trade-off to review'

  return `${warningCount} points to consider`
}

export function CityResultCardFront({
  actionRef,
  result,
  onShowBack,
}: CityResultCardFrontProps) {
  const { bestScenario } = result
  const { jobContext, livingScenario } = bestScenario
  const fitReasons = formatFitReasons(result)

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
          <p className="text-xs text-muted-foreground">match</p>
        </div>
      </div>

      <div className="mt-6 border-b border-border/70 pb-6">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Modeled destination
        </p>
        <h2 className="mt-2 text-4xl font-semibold tracking-[-0.05em]">
          {result.destinationCityName}
        </h2>
      </div>

      <section className="mt-6" aria-label="Selected opportunity">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Selected opportunity
        </p>
        <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em]">{jobContext.roleTitle}</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {jobContext.companyName}
        </p>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex items-start gap-2">
            <MapPin
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-muted-foreground"
            />
            <div>
              <dt className="text-xs text-muted-foreground">
                Original job location
              </dt>
              <dd>{jobContext.originalJobLocation}</dd>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <BriefcaseBusiness
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-muted-foreground"
            />
            <div>
              <dt className="text-xs text-muted-foreground">
                Salary and employment
              </dt>
              <dd>
                {formatAnnualSalary(jobContext.annualSalary)} ·{' '}
                {jobContext.employmentType}
              </dd>
            </div>
          </div>
        </dl>
      </section>

      <section
        className="mt-6 rounded-xl border border-border/65 bg-muted/45 p-5"
        aria-label="Living scenario"
      >
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Suggested living scenario
        </p>
        <h3 className="mt-2 font-semibold">{livingScenario.areaName}</h3>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3 md:grid-cols-1">
          <div className="flex gap-2">
            <Clock3
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-muted-foreground"
            />
            <div>
              <dt className="text-xs text-muted-foreground">One-way commute</dt>
              <dd>{livingScenario.commuteMinutes} minutes</dd>
            </div>
          </div>
          <div className="flex gap-2">
            <Home
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-muted-foreground"
            />
            <div>
              <dt className="text-xs text-muted-foreground">Monthly rent</dt>
              <dd>{formatMonthlyRent(livingScenario.monthlyRent)}</dd>
            </div>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Rent burden</dt>
            <dd>{bestScenario.rentBurdenPercent}% estimated</dd>
          </div>
        </dl>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          {livingScenario.description}
        </p>
      </section>

      <section className="mt-7" aria-label="Strongest fit reasons">
        <h3 className="text-lg font-semibold tracking-[-0.02em]">Why it fits</h3>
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
          {getWarningSummary(result)}
        </p>
        <button
          aria-label={`See trade-offs for ${result.destinationCityName}`}
          className="cf-secondary-action mt-4 w-full"
          onClick={onShowBack}
          ref={actionRef}
          type="button"
        >
          See Trade-offs
        </button>
      </div>
    </div>
  )
}
