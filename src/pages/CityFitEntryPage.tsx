import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHero } from '@/components/PageHero'
import { SelectedJobSummary } from '@/components/SelectedJobSummary'
import { useJobSelectionStore } from '@/hooks/useJobSelectionStore'
import { useOpportunities } from '@/hooks/useOpportunities'
import { useTranslation } from '@/i18n/useTranslation'

const minimumSelection = 2
const primaryLinkStyles =
  'inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
const secondaryLinkStyles =
  'inline-flex h-10 items-center justify-center gap-2 rounded-md border bg-background px-4 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

export function CityFitEntryPage() {
  const selectedJobIds = useJobSelectionStore((state) => state.selectedJobIds)
  const { opportunities, userType } = useOpportunities()
  const { t } = useTranslation()
  const selectedJobs = opportunities.filter((job) =>
    selectedJobIds.includes(job.id),
  )
  const hasEnoughJobs = selectedJobs.length >= minimumSelection
  const mode = userType === 'internal' ? 'internal' : 'external'

  if (!hasEnoughJobs) {
    return (
      <section aria-labelledby="city-fit-entry-title">
        <PageHero
          description={t('cityFit.missing.description', {
            count: selectedJobs.length,
            noun: t(
              selectedJobs.length === 1
                ? 'cityFit.missing.noun.one'
                : 'cityFit.missing.noun.other',
            ),
          })}
          eyebrow={t('cityFit.eyebrow')}
          title={t('cityFit.missing.title')}
          titleId="city-fit-entry-title"
        />
        <div className="mt-8 rounded-lg border bg-muted/30 p-5">
          <p className="text-sm leading-6 text-muted-foreground">
            {t(`cityFit.missing.help.${mode}`)}
          </p>
          <Link className={`${primaryLinkStyles} mt-5`} to="/jobs">
            <ArrowLeft aria-hidden="true" className="size-4" />
            {t(`cityFit.back.${mode}`)}
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section aria-labelledby="city-fit-entry-title">
      <PageHero
        description={t(`cityFit.${mode}.description`)}
        eyebrow={t('cityFit.eyebrow')}
        title={t(`cityFit.${mode}.title`)}
        titleId="city-fit-entry-title"
      />

      <div className="mt-8 rounded-lg border bg-muted/30 p-5">
        <h2 className="font-semibold">{t('cityFit.introduction')}</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {t('cityFit.introduction.description')}
        </p>
      </div>

      <section aria-labelledby="selected-jobs-title" className="mt-10">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-semibold" id="selected-jobs-title">
            {t(`cityFit.selected.${mode}`)}
          </h2>
          <span className="text-sm text-muted-foreground">
            {t('cityFit.opportunityCount', { count: selectedJobs.length })}
          </span>
        </div>
        <div className="mt-4 space-y-3">
          {selectedJobs.map((job) => (
            <SelectedJobSummary job={job} key={job.id} />
          ))}
        </div>
      </section>

      <nav
        aria-label={t('cityFit.eyebrow')}
        className="mt-10 flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between"
      >
        <Link className={secondaryLinkStyles} to="/jobs">
          <ArrowLeft aria-hidden="true" className="size-4" />
          {t(`cityFit.back.${mode}`)}
        </Link>
        <Link className={primaryLinkStyles} to="/questionnaire">
          {t('cityFit.findType')}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </nav>
    </section>
  )
}
