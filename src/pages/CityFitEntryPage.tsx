import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHero } from '@/components/PageHero'
import { SelectedJobSummary } from '@/components/SelectedJobSummary'
import { jobs } from '@/data/jobs'
import { useJobSelectionStore } from '@/hooks/useJobSelectionStore'

const minimumSelection = 2
const primaryLinkStyles =
  'inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
const secondaryLinkStyles =
  'inline-flex h-10 items-center justify-center gap-2 rounded-md border bg-background px-4 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

export function CityFitEntryPage() {
  const selectedJobIds = useJobSelectionStore((state) => state.selectedJobIds)
  const selectedJobs = jobs.filter((job) => selectedJobIds.includes(job.id))
  const hasEnoughJobs = selectedJobs.length >= minimumSelection

  if (!hasEnoughJobs) {
    return (
      <section aria-labelledby="city-fit-entry-title">
        <PageHero
          description={`You currently have ${selectedJobs.length} selected ${
            selectedJobs.length === 1 ? 'job' : 'jobs'
          }. City Fit needs at least two opportunities before it can begin the comparison.`}
          eyebrow="City Fit Entry"
          title="Select at least two jobs first"
          titleId="city-fit-entry-title"
        />
        <div className="mt-8 rounded-lg border bg-muted/30 p-5">
          <p className="text-sm leading-6 text-muted-foreground">
            Return to Job Comparison to choose the opportunities you want to
            evaluate. Your existing selection will remain available.
          </p>
          <Link className={`${primaryLinkStyles} mt-5`} to="/jobs">
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back to Job Comparison
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section aria-labelledby="city-fit-entry-title">
      <PageHero
        description="The same salary can feel very different in another city. City Fit compares the work context of your selected opportunities with the living priorities that matter to you, then models those opportunities in Fukuoka, Hiroshima, and Nagasaki."
        eyebrow="City Fit Entry"
        title="Turn job opportunities into a life comparison"
        titleId="city-fit-entry-title"
      />

      <div className="mt-8 rounded-lg border bg-muted/30 p-5">
        <h2 className="font-semibold">Introduction</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          You will answer six short questions to find the city that fit your
          lifestyle!
        </p>
      </div>

      <section aria-labelledby="selected-jobs-title" className="mt-10">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-semibold" id="selected-jobs-title">
            Selected jobs
          </h2>
          <span className="text-sm text-muted-foreground">
            {selectedJobs.length} opportunities
          </span>
        </div>
        <div className="mt-4 space-y-3">
          {selectedJobs.map((job) => (
            <SelectedJobSummary job={job} key={job.id} />
          ))}
        </div>
      </section>

      <nav
        aria-label="City Fit entry navigation"
        className="mt-10 flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between"
      >
        <Link className={secondaryLinkStyles} to="/jobs">
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back to Job Comparison
        </Link>
        <Link className={primaryLinkStyles} to="/questionnaire">
          Find My City Type
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </nav>
    </section>
  )
}
