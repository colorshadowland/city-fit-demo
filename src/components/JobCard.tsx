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
        'flex h-full w-full flex-col rounded-lg border bg-card p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
        isSelected && 'border-primary ring-1 ring-primary',
      )}
      onClick={() => onToggle(job.id)}
      type="button"
    >
      <div className="flex w-full items-start justify-between gap-3">
        <p className="text-xs font-medium text-muted-foreground">
          {copy.companyName}
        </p>
        <span
          className={cn(
            'inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-1 text-xs font-medium',
            isSelected
              ? 'border-primary bg-primary text-primary-foreground'
              : 'text-muted-foreground',
          )}
        >
          {isSelected && <Check aria-hidden="true" className="size-3" />}
          {isSelected ? t('common.selected') : t('common.select')}
        </span>
      </div>

      <h2 className="mt-4 text-lg font-semibold leading-snug">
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
          <dt className="text-xs text-muted-foreground">
            {t('jobs.card.annualSalary')}
          </dt>
          <dd className="mt-1 font-semibold">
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

      <p className="mt-5 text-sm leading-6 text-muted-foreground">
        {copy.workStyleDescription}
      </p>
    </button>
  )
}
