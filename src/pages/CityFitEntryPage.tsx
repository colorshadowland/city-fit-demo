import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHero } from '@/components/PageHero'
import { SelectedJobSummary } from '@/components/SelectedJobSummary'
import { jobs } from '@/data/jobs'
import { useJobSelectionStore } from '@/hooks/useJobSelectionStore'

const minimumSelection = 2
const primaryLinkStyles =
  'cf-primary-action'
const secondaryLinkStyles =
  'cf-secondary-action'
const introductionCities = [
  'Fukuoka',
  'Hiroshima',
  'Nagasaki',
  'Tokyo',
  'Osaka',
  'Kyoto',
  'Sapporo',
  'Yokohama',
  'Kobe',
]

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
        <div className="cf-surface mt-8 p-6">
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
        description="The same salary can feel very different in another city. City Fit compares the work context of your selected opportunities with the living priorities that matter to you, then models those opportunities in other cities that might suit you."
        eyebrow="City Fit Entry"
        title="Turn job opportunities into a life comparison"
        titleId="city-fit-entry-title"
      />

      <div className="cf-surface mt-10 grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <p className="cf-eyebrow">A clearer next step</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.035em]">Introduction</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            You will answer six short questions to find the city that fit your
            lifestyle!
          </p>
        </div>
        <div
          aria-label="Cities City Fit may explore"
          className="grid grid-cols-2 gap-2 sm:grid-cols-3"
        >
          {introductionCities.map((city) => (
            <div className="rounded-xl bg-muted/60 p-3 text-center" key={city}>
              <MapPin aria-hidden="true" className="mx-auto size-4 text-primary" />
              <p className="mt-2 text-xs font-semibold sm:text-sm">{city}</p>
            </div>
          ))}
        </div>
      </div>

      <section aria-labelledby="selected-jobs-title" className="mt-12">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="cf-section-title" id="selected-jobs-title">
            Selected jobs
          </h2>
          <span className="text-sm text-muted-foreground">
            {selectedJobs.length} opportunities
          </span>
        </div>
        <div className="mt-5 grid gap-3 lg:grid-cols-2">
          {selectedJobs.map((job) => (
            <SelectedJobSummary job={job} key={job.id} />
          ))}
        </div>
      </section>

      <nav
        aria-label="City Fit entry navigation"
        className="cf-navigation"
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
