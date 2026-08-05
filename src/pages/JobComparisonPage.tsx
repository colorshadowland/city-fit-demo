import { ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { JobCard } from '@/components/JobCard'
import { PageHero } from '@/components/PageHero'
import { useJobSelectionStore } from '@/hooks/useJobSelectionStore'
import { useOpportunities } from '@/hooks/useOpportunities'
import { useTranslation } from '@/i18n/useTranslation'
import { cn } from '@/lib/utils'

const minimumSelection = 2

export function JobComparisonPage() {
  const navigate = useNavigate()
  const selectedJobIds = useJobSelectionStore((state) => state.selectedJobIds)
  const toggleJob = useJobSelectionStore((state) => state.toggleJob)
  const { opportunities, userType } = useOpportunities()
  const { t } = useTranslation()
  const selectedCount = opportunities.filter((opportunity) =>
    selectedJobIds.includes(opportunity.id),
  ).length
  const canContinue = selectedCount >= minimumSelection
  const mode = userType === 'internal' ? 'internal' : 'external'

  return (
    <section aria-labelledby="job-comparison-title">
      <PageHero
        description={t(`jobs.${mode}.description`)}
        eyebrow={t(`jobs.${mode}.eyebrow`)}
        title={t(`jobs.${mode}.heading`)}
        titleId="job-comparison-title"
      />

      <div className="mt-12 flex items-end justify-between gap-4">
        <div>
          <h2 className="cf-section-title">{t(`jobs.available.${mode}`)}</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {t('jobs.minimum', { count: minimumSelection })}
          </p>
        </div>
        <p
          aria-live="polite"
          className="cf-meta-badge shrink-0"
        >
          {t('jobs.selectedCount', {
            selected: selectedCount,
            total: opportunities.length,
          })}
        </p>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        {opportunities.map((job) => (
          <JobCard
            isSelected={selectedJobIds.includes(job.id)}
            job={job}
            key={job.id}
            onToggle={toggleJob}
          />
        ))}
      </div>

      <div className="cf-surface mt-10 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <p className="text-sm text-muted-foreground">
          {canContinue
            ? t('jobs.ready')
            : t(
                minimumSelection - selectedCount === 1
                  ? 'jobs.moreNeeded.one'
                  : 'jobs.moreNeeded.other',
                { count: minimumSelection - selectedCount },
              )}
        </p>
        <button
          className={cn(
            'cf-primary-action shrink-0',
            !canContinue && 'cursor-not-allowed',
          )}
          disabled={!canContinue}
          onClick={() => navigate('/city-fit')}
          type="button"
        >
          {t('common.continue')}
          <ChevronRight aria-hidden="true" className="size-4" />
        </button>
      </div>
    </section>
  )
}
