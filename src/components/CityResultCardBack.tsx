import type { RefObject } from 'react'
import { ArrowLeft, ArrowRight, AlertTriangle } from 'lucide-react'
import { SourceDialog } from '@/components/SourceDialog'
import { cn } from '@/lib/utils'
import type { CityMatchResult, HiddenRisk } from '@/types/matching'
import { getCityName } from '@/i18n/domain'
import { useTranslation } from '@/i18n/useTranslation'

type CityResultCardBackProps = {
  actionRef: RefObject<HTMLButtonElement | null>
  hiddenRisks: HiddenRisk[]
  result: CityMatchResult
  onShowFront: () => void
  onTrial: () => void
}

function getRiskStyles(risk: HiddenRisk) {
  if (risk.severity === 'high') {
    return 'border-foreground/30 bg-muted/70'
  }

  if (risk.severity === 'medium') return 'border-border bg-muted/40'

  return 'border-border bg-background'
}

export function CityResultCardBack({
  actionRef,
  hiddenRisks,
  result,
  onShowFront,
  onTrial,
}: CityResultCardBackProps) {
  const scenario = result.bestScenario.livingScenario
  const { t } = useTranslation()
  const cityName = getCityName(
    result.destinationCityId,
    result.destinationCityName,
    t,
  )

  return (
    <div className="flex h-full flex-col rounded-xl border bg-card p-5">
      <button
        aria-label={t('risks.backAria', { city: cityName })}
        className="inline-flex h-9 w-fit items-center justify-center gap-2 rounded-md border bg-background px-3 text-sm font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        onClick={onShowFront}
        ref={actionRef}
        type="button"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        {t('risks.back')}
      </button>

      <div className="mt-6 border-b pb-5">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {cityName}
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">
          {t('risks.heading')}
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {t('risks.description')}
        </p>
      </div>

      <section className="mt-5" aria-label={t('risks.hidden')}>
        <h3 className="font-semibold">{t('risks.hidden')}</h3>
        <div className="mt-3 space-y-3">
          {hiddenRisks.map((risk) => (
            <article
              className={cn('rounded-lg border p-4', getRiskStyles(risk))}
              key={risk.id}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex gap-2">
                  <AlertTriangle
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                  />
                  <h4 className="text-sm font-semibold">{risk.title}</h4>
                </div>
                <span className="shrink-0 rounded-full border bg-background px-2 py-1 text-[0.6875rem] font-medium text-muted-foreground">
                  {risk.treatmentLabel}
                </span>
              </div>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {risk.description}
              </p>
              {(risk.value || risk.preferredLimit) && (
                <dl className="mt-3 grid gap-2 text-xs sm:grid-cols-2 md:grid-cols-1">
                  {risk.value && (
                    <div>
                      <dt className="text-muted-foreground">
                        {t('risks.modeledValue')}
                      </dt>
                      <dd className="mt-0.5 font-medium text-foreground">
                        {risk.value}
                      </dd>
                    </div>
                  )}
                  {risk.preferredLimit && (
                    <div>
                      <dt className="text-muted-foreground">
                        {t('risks.preferredLimit')}
                      </dt>
                      <dd className="mt-0.5 font-medium text-foreground">
                        {risk.preferredLimit}
                      </dd>
                    </div>
                  )}
                </dl>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="mt-6 rounded-lg border p-4" aria-label={t('risks.evidence')}>
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-semibold">{t('risks.evidence')}</h3>
          <span className="rounded-full bg-muted px-2 py-1 text-xs text-muted-foreground">
            {t('common.demoData')}
          </span>
        </div>
        <dl className="mt-3 space-y-2 text-sm">
          <div>
            <dt className="text-xs text-muted-foreground">
              {t('risks.providerType')}
            </dt>
            <dd>{t('risks.provider.fictional')}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">
              {t('risks.updated')}
            </dt>
            <dd>{scenario.updatedAt}</dd>
          </div>
        </dl>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          {t('risks.evidenceDescription')}
        </p>
        <div className="mt-4">
          <SourceDialog result={result} />
        </div>
      </section>

      <button
        className="mt-auto inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        onClick={onTrial}
        type="button"
      >
        {t('risks.trial', { city: cityName })}
        <ArrowRight aria-hidden="true" className="size-4" />
      </button>
    </div>
  )
}
