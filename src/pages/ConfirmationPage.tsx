import { useEffect, useRef } from 'react'
import { ArrowLeft, RotateCcw } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { ConfirmationSummary } from '@/components/ConfirmationSummary'
import { Button } from '@/components/ui/button'
import { useCityTypeStore } from '@/hooks/useCityTypeStore'
import { useJobSelectionStore } from '@/hooks/useJobSelectionStore'
import { useMatchingStore } from '@/hooks/useMatchingStore'
import { usePriorityStore } from '@/hooks/usePriorityStore'
import { useQuestionnaireStore } from '@/hooks/useQuestionnaireStore'
import { useRegistrationStore } from '@/hooks/useRegistrationStore'
import {
  isValidConfirmedRegistration,
  resolveSelectedTrialContext,
} from '@/lib/registration'

function ConfirmationAccessFallback({ onBack }: { onBack: () => void }) {
  return (
    <section aria-labelledby="confirmation-access-title">
      <p className="cf-eyebrow">Confirmation</p>
      <h1
        className="cf-page-title"
        id="confirmation-access-title"
      >
        No demo interest has been confirmed
      </h1>
      <p className="cf-lead">
        Choose a valid City Fit Trial and complete its mock registration before
        viewing a confirmation.
      </p>
      <Button className="mt-8" onClick={onBack} size="lg" type="button">
        <ArrowLeft aria-hidden="true" />
        Back to Top 3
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
  const resetMatching = useMatchingStore((state) => state.resetMatching)
  const registrationStatus = useRegistrationStore(
    (state) => state.registrationStatus,
  )
  const demoRegistration = useRegistrationStore(
    (state) => state.demoRegistration,
  )
  const resetRegistration = useRegistrationStore(
    (state) => state.resetRegistration,
  )
  const resetJobSelection = useJobSelectionStore(
    (state) => state.resetJobSelection,
  )
  const resetQuestionnaire = useQuestionnaireStore(
    (state) => state.resetQuestionnaire,
  )
  const resetPriorities = usePriorityStore((state) => state.resetPriorities)
  const resetCityType = useCityTypeStore((state) => state.resetCityType)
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
    resetRegistration()
    resetMatching()
    resetCityType()
    resetPriorities()
    resetQuestionnaire()
    resetJobSelection()
    navigate('/jobs', { replace: true })
  }

  return (
    <section aria-labelledby="confirmation-title">
      <div aria-live="polite" role="status">
        <div className="mb-7 grid size-16 place-items-center rounded-full bg-success/10 text-success shadow-[var(--shadow-1)]" aria-hidden="true">
          <span className="size-3 rounded-full bg-success" />
        </div>
        <p className="cf-eyebrow">
          Demo confirmation
        </p>
        <h1
          className="mt-4 text-4xl font-semibold leading-[1.02] tracking-[-0.05em] outline-none sm:text-6xl"
          id="confirmation-title"
          ref={headingRef}
          tabIndex={-1}
        >
          Interest Recorded
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
          This is a demo confirmation only. No booking was created and no
          personal data was sent.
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
        <h2 className="text-lg font-semibold tracking-[-0.02em]">What would happen next</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          In a production service, the user would receive verified availability
          and further instructions from the Trial Day organizer. Nothing has
          been sent or reserved in this demo.
        </p>
      </section>

      <nav
        aria-label="Confirmation navigation"
        className="cf-navigation"
      >
        <Button
          onClick={restartDemo}
          size="lg"
          type="button"
          variant="outline"
        >
          <RotateCcw aria-hidden="true" />
          Restart Demo
        </Button>
        <Button
          onClick={() => navigate('/results')}
          size="lg"
          type="button"
        >
          <ArrowLeft aria-hidden="true" />
          Back to Top 3
        </Button>
      </nav>
    </section>
  )
}
