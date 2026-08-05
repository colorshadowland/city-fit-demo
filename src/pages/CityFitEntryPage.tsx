import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHero } from '@/components/PageHero'
import { SelectedJobSummary } from '@/components/SelectedJobSummary'
import { useJobSelectionStore } from '@/hooks/useJobSelectionStore'
import { useOpportunities } from '@/hooks/useOpportunities'
import { useTranslation } from '@/i18n/useTranslation'

const minimumSelection = 2
const primaryLinkStyles =
  'cf-primary-action'
const secondaryLinkStyles =
  'cf-secondary-action'
const introductionCities = [
  'fukuoka',
  'hiroshima',
  'nagasaki',
  'tokyo',
  'osaka',
  'kyoto',
  'sapporo',
  'yokohama',
  'kobe',
]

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
        <div className="cf-surface mt-8 p-6">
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

      <div className="cf-surface mt-10 grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <p className="cf-eyebrow">City Fit</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.035em]">
            {t('cityFit.introduction')}
          </h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            {t('cityFit.introduction.description')}
          </p>
        </div>
        <div
          aria-label={t('cityFit.citiesAria')}
          className="grid grid-cols-2 gap-2 sm:grid-cols-3"
        >
          {introductionCities.map((city) => (
            <div className="rounded-xl bg-muted/60 p-3 text-center" key={city}>
              <MapPin aria-hidden="true" className="mx-auto size-4 text-primary" />
              <p className="mt-2 text-xs font-semibold sm:text-sm">
                {t(`data.city.${city}`)}
              </p>
            </div>
          ))}
        </div>
      </div>

      <section aria-labelledby="selected-jobs-title" className="mt-12">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="cf-section-title" id="selected-jobs-title">
            {t(`cityFit.selected.${mode}`)}
          </h2>
          <span className="text-sm text-muted-foreground">
            {t('cityFit.opportunityCount', { count: selectedJobs.length })}
          </span>
        </div>
        <div className="mt-5 grid gap-3 lg:grid-cols-2">
          {selectedJobs.map((job) => (
            <SelectedJobSummary job={job} key={job.id} />
          ))}
        </div>
      </section>

      <nav
        aria-label={t('cityFit.eyebrow')}
        className="cf-navigation"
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
