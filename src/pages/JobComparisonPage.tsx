import { ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { JobCard } from '@/components/JobCard'
import { PageHero } from '@/components/PageHero'
import { jobs } from '@/data/jobs'
import { useJobSelectionStore } from '@/hooks/useJobSelectionStore'
import { cn } from '@/lib/utils'

const minimumSelection = 2

export function JobComparisonPage() {
  const navigate = useNavigate()
  const selectedJobIds = useJobSelectionStore((state) => state.selectedJobIds)
  const toggleJob = useJobSelectionStore((state) => state.toggleJob)
  const canContinue = selectedJobIds.length >= minimumSelection

  return (
    <section aria-labelledby="job-comparison-title">
      <PageHero
        description="Choose the opportunities you want City Fit to model. You can compare how each salary and work context could support a different kind of everyday life."
        eyebrow="Job Comparison"
        title="Choose job opportunities to compare"
        titleId="job-comparison-title"
      />

      <div className="mt-12 flex items-end justify-between gap-4">
        <div>
          <h2 className="cf-section-title">Available opportunities</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Select at least {minimumSelection} jobs to continue.
          </p>
        </div>
        <p
          aria-live="polite"
          className="cf-meta-badge shrink-0"
        >
          {selectedJobIds.length} of {jobs.length} selected
        </p>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        {jobs.map((job) => (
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
            ? 'Your comparison is ready.'
            : `Choose ${minimumSelection - selectedJobIds.length} more ${
                minimumSelection - selectedJobIds.length === 1 ? 'job' : 'jobs'
              } to continue.`}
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
          Continue
          <ChevronRight aria-hidden="true" className="size-4" />
        </button>
      </div>
    </section>
  )
}
