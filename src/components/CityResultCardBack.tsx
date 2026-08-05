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
    return 'border-danger/20 bg-danger/[0.045]'
  }

  if (risk.severity === 'medium') return 'border-warning/25 bg-warning/[0.055]'

  return 'border-border/80 bg-background/75'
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
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-card p-6 shadow-[var(--shadow-2)]">
      <button
        aria-label={t('risks.backAria', { city: cityName })}
        className="cf-secondary-action min-h-9 w-fit px-3.5 py-1.5 text-xs"
        onClick={onShowFront}
        ref={actionRef}
        type="button"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        {t('risks.back')}
      </button>

      <div className="mt-6 border-b border-border/70 pb-6">
        <p className="cf-eyebrow">
          {cityName}
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em]">
          {t('risks.heading')}
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {t('risks.description')}
        </p>
      </div>

      <section className="mt-5" aria-label={t('risks.hidden')}>
        <h3 className="text-lg font-semibold tracking-[-0.02em]">
          {t('risks.hidden')}
        </h3>
        <div className="mt-3 space-y-3">
          {hiddenRisks.map((risk) => (
            <article
              className={cn('rounded-xl border p-4', getRiskStyles(risk))}
              key={risk.id}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex gap-2">
                  <AlertTriangle
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-warning"
                  />
                  <h4 className="text-sm font-semibold">{risk.title}</h4>
                </div>
                <span className="shrink-0 rounded-full border border-border/80 bg-background/80 px-2.5 py-1 text-[0.6875rem] font-semibold text-muted-foreground">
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

      <section
        aria-label={t('risks.evidence')}
        className="mt-6 rounded-xl border border-border/80 bg-muted/35 p-5"
      >
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-semibold">{t('risks.evidence')}</h3>
          <span className="cf-meta-badge">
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
        className="cf-primary-action mt-auto w-full"
        onClick={onTrial}
        type="button"
      >
        {t('risks.trial', { city: cityName })}
        <ArrowRight aria-hidden="true" className="size-4" />
      </button>
    </div>
  )
}
