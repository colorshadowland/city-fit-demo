import { ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { JobCard } from '@/components/JobCard'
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
      <p className="text-sm font-medium text-muted-foreground">Job Comparison</p>
      <h1
        className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl"
        id="job-comparison-title"
      >
        Choose job opportunities to compare
      </h1>

      <div className="mt-8 flex items-end justify-between gap-4">
        <div>
          <h2 className="font-semibold">Available opportunities</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Select at least {minimumSelection} jobs to continue.
          </p>
        </div>
        <p
          aria-live="polite"
          className="shrink-0 text-sm font-medium text-muted-foreground"
        >
          {selectedJobIds.length} of {jobs.length} selected
        </p>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {jobs.map((job) => (
          <JobCard
            isSelected={selectedJobIds.includes(job.id)}
            job={job}
            key={job.id}
            onToggle={toggleJob}
          />
        ))}
      </div>

      <div className="mt-10 flex items-center justify-between gap-4 border-t pt-6">
        <p className="text-sm text-muted-foreground">
          {canContinue
            ? 'Your comparison is ready.'
            : `Choose ${minimumSelection - selectedJobIds.length} more ${
                minimumSelection - selectedJobIds.length === 1 ? 'job' : 'jobs'
              } to continue.`}
        </p>
        <button
          className={cn(
            'inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-md px-4 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            canContinue
              ? 'bg-primary text-primary-foreground hover:bg-primary/90'
              : 'cursor-not-allowed bg-muted text-muted-foreground',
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
