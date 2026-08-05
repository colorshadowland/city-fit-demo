import { BriefcaseBusiness, Check, MapPin } from 'lucide-react'
import { formatAnnualSalary } from '@/lib/formatters'
import { cn } from '@/lib/utils'
import type { Job } from '@/types/job'
import { getEmploymentTypeLabel, getJobCopy } from '@/i18n/domain'
import { useTranslation } from '@/i18n/useTranslation'

type JobCardProps = {
  job: Job
  isSelected: boolean
  onToggle: (jobId: string) => void
}

export function JobCard({ job, isSelected, onToggle }: JobCardProps) {
  const { language, t } = useTranslation()
  const copy = getJobCopy(job, t)

  return (
    <button
      aria-pressed={isSelected}
      className={cn(
        'group flex h-full w-full flex-col rounded-2xl border border-border/80 bg-card p-6 text-left shadow-[var(--shadow-1)] transition-[transform,box-shadow,border-color,background-color] duration-200 ease-out hover:-translate-y-1 hover:shadow-[var(--shadow-2)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/35 focus-visible:ring-offset-3 focus-visible:ring-offset-background',
        isSelected && 'border-primary/70 bg-primary/[0.045] ring-2 ring-primary/25',
      )}
      onClick={() => onToggle(job.id)}
      type="button"
    >
      <div className="flex w-full items-start justify-between gap-3">
        <p className="text-xs font-semibold tracking-wide text-muted-foreground">
          {copy.companyName}
        </p>
        <span
          className={cn(
            'inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[0.6875rem] font-semibold transition-colors',
            isSelected
              ? 'border-primary bg-primary text-primary-foreground'
              : 'bg-background/70 text-muted-foreground',
          )}
        >
          {isSelected && <Check aria-hidden="true" className="size-3" />}
          {isSelected ? t('common.selected') : t('common.select')}
        </span>
      </div>

      <h2 className="mt-7 text-xl font-semibold leading-snug tracking-[-0.025em]">
        {copy.roleTitle}
      </h2>

      <dl className="mt-5 space-y-3 text-sm">
        <div className="flex items-center gap-2">
          <MapPin aria-hidden="true" className="size-4 text-muted-foreground" />
          <dt className="sr-only">
            {t(
              job.internalOpportunity
                ? 'jobs.card.assignmentLocation'
                : 'jobs.card.currentLocation',
            )}
          </dt>
          <dd>{copy.currentCity}</dd>
        </div>
        <div className="flex items-center gap-2">
          <BriefcaseBusiness
            aria-hidden="true"
            className="size-4 text-muted-foreground"
          />
          <dt className="sr-only">{t('jobs.card.employmentType')}</dt>
          <dd>{getEmploymentTypeLabel(job.employmentType, t)}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-muted-foreground">
            {t('jobs.card.annualSalary')}
          </dt>
          <dd className="mt-1 text-lg font-semibold tracking-[-0.02em]">
            {formatAnnualSalary(job.annualSalary, language)}
          </dd>
        </div>
      </dl>

      {copy.department && (
        <p className="mt-4 text-xs leading-5 text-muted-foreground">
          <span className="font-medium text-foreground">
            {t('jobs.card.department')}:
          </span>{' '}
          {copy.department}
        </p>
      )}

      {copy.salaryContext && (
        <p className="mt-2 text-xs leading-5 text-muted-foreground">
          {copy.salaryContext}
        </p>
      )}

      <p className="mt-auto border-t border-border/70 pt-5 text-sm leading-6 text-muted-foreground">
        {copy.workStyleDescription}
      </p>
    </button>
  )
}
