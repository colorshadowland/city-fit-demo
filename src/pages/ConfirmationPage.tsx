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
      <p className="text-sm font-medium text-muted-foreground">
        {t('nav.confirmation.title')}
      </p>
      <h1
        className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
        id="confirmation-access-title"
      >
        {t('confirmation.access.title')}
      </h1>
      <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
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
        <p className="text-sm font-medium text-muted-foreground">
          {t('confirmation.eyebrow')}
        </p>
        <h1
          className="mt-3 text-3xl font-semibold tracking-tight outline-none sm:text-4xl"
          id="confirmation-title"
          ref={headingRef}
          tabIndex={-1}
        >
          {t('confirmation.title')}
        </h1>
        <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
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

      <section className="mt-8 rounded-lg border bg-muted/30 p-5">
        <h2 className="font-semibold">{t('confirmation.next.title')}</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {t('confirmation.next.description')}
        </p>
      </section>

      <nav
        aria-label={t('nav.confirmation.title')}
        className="mt-10 flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between"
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
