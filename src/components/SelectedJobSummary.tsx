import { MapPin } from 'lucide-react'
import { formatAnnualSalary } from '@/lib/formatters'
import type { Job } from '@/types/job'

type SelectedJobSummaryProps = {
  job: Job
}

export function SelectedJobSummary({ job }: SelectedJobSummaryProps) {
  return (
    <article className="rounded-xl border border-border/75 bg-card p-5 shadow-[var(--shadow-1)]">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <h3 className="font-semibold tracking-[-0.015em]">{job.roleTitle}</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {job.companyName}
          </p>
        </div>
        <dl className="grid shrink-0 grid-cols-2 gap-x-8 gap-y-1 text-sm sm:text-right">
          <div>
            <dt className="text-xs text-muted-foreground">Current location</dt>
            <dd className="mt-1 inline-flex items-center gap-1.5 font-medium">
              <MapPin
                aria-hidden="true"
                className="size-3.5 text-muted-foreground"
              />
              {job.currentCity}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Annual salary</dt>
            <dd className="mt-1 font-medium">
              {formatAnnualSalary(job.annualSalary)}
            </dd>
          </div>
        </dl>
      </div>
    </article>
  )
}
