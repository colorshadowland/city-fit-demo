import { useEffect, useRef } from 'react'
import { ArrowLeft, RotateCcw } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { ConfirmationSummary } from '@/components/ConfirmationSummary'
import { Button } from '@/components/ui/button'
import { useMatchingStore } from '@/hooks/useMatchingStore'
import { useRegistrationStore } from '@/hooks/useRegistrationStore'
import {
  isValidConfirmedRegistration,
  resolveSelectedTrialContext,
} from '@/lib/registration'
import { useTranslation } from '@/i18n/useTranslation'
import { resetDemoJourney } from '@/lib/resetDemo'

function ConfirmationAccessFallback({ onBack }: { onBack: () => void }) {
  const { t } = useTranslation()

  return (
    <section aria-labelledby="confirmation-access-title">
      <p className="cf-eyebrow">{t('nav.confirmation.title')}</p>
      <h1
        className="cf-page-title"
        id="confirmation-access-title"
      >
        {t('confirmation.access.title')}
      </h1>
      <p className="cf-lead">
        {t('confirmation.access.description')}
      </p>
      <Button className="mt-8" onClick={onBack} size="lg" type="button">
        <ArrowLeft aria-hidden="true" />
        {t('trial.backTop3')}
      </Button>
    </section>
  )
}

export function ConfirmationPage() {
  const navigate = useNavigate()
  const headingRef = useRef<HTMLHeadingElement>(null)
  const cityMatchResults = useMatchingStore(
    (state) => state.cityMatchResults,
  )
  const matchingStatus = useMatchingStore((state) => state.matchingStatus)
  const selectedResultId = useMatchingStore(
    (state) => state.selectedResultId,
  )
  const selectedDestinationCityId = useMatchingStore(
    (state) => state.selectedDestinationCityId,
  )
  const selectedTrialId = useMatchingStore((state) => state.selectedTrialId)
  const registrationStatus = useRegistrationStore(
    (state) => state.registrationStatus,
  )
  const demoRegistration = useRegistrationStore(
    (state) => state.demoRegistration,
  )
  const { t } = useTranslation()
  const selectedTrialContext = resolveSelectedTrialContext({
    matchingStatus,
    cityMatchResults,
    selectedResultId,
    selectedDestinationCityId,
    selectedTrialId,
  })
  const confirmationIsValid =
    registrationStatus === 'confirmed_demo' &&
    selectedTrialContext !== null &&
    isValidConfirmedRegistration(demoRegistration, selectedTrialContext)

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  if (
    !confirmationIsValid ||
    !selectedTrialContext ||
    !demoRegistration
  ) {
    return <ConfirmationAccessFallback onBack={() => navigate('/results')} />
  }

  const { result, trialDefinition } = selectedTrialContext

  function restartDemo() {
    resetDemoJourney()
    navigate('/user-type', { replace: true })
  }

  return (
    <section aria-labelledby="confirmation-title">
      <div aria-live="polite" role="status">
        <div className="mb-7 grid size-16 place-items-center rounded-full bg-success/10 text-success shadow-[var(--shadow-1)]" aria-hidden="true">
          <span className="size-3 rounded-full bg-success" />
        </div>
        <p className="cf-eyebrow">
          {t('confirmation.eyebrow')}
        </p>
        <h1
          className="mt-4 text-4xl font-semibold leading-[1.02] tracking-[-0.05em] outline-none sm:text-6xl"
          id="confirmation-title"
          ref={headingRef}
          tabIndex={-1}
        >
          {t('confirmation.title')}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
          {t('confirmation.description')}
        </p>
      </div>

      <div className="mt-8">
        <ConfirmationSummary
          registration={demoRegistration}
          result={result}
          trialDefinition={trialDefinition}
        />
      </div>

      <section className="cf-surface-subtle mt-8 p-6">
        <h2 className="text-lg font-semibold tracking-[-0.02em]">
          {t('confirmation.next.title')}
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {t('confirmation.next.description')}
        </p>
      </section>

      <nav
        aria-label={t('nav.confirmation.title')}
        className="cf-navigation"
      >
        <Button
          onClick={restartDemo}
          size="lg"
          type="button"
          variant="outline"
        >
          <RotateCcw aria-hidden="true" />
          {t('confirmation.restart')}
        </Button>
        <Button
          onClick={() => navigate('/results')}
          size="lg"
          type="button"
        >
          <ArrowLeft aria-hidden="true" />
          {t('trial.backTop3')}
        </Button>
      </nav>
    </section>
  )
}
