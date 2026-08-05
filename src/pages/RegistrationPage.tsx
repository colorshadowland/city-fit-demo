import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { DateOption } from '@/components/DateOption'
import { ParticipantSelector } from '@/components/ParticipantSelector'
import { RegistrationSummary } from '@/components/RegistrationSummary'
import { Button } from '@/components/ui/button'
import { useMatchingStore } from '@/hooks/useMatchingStore'
import { useRegistrationStore } from '@/hooks/useRegistrationStore'
import {
  getRegistrationValidation,
  resolveSelectedTrialContext,
} from '@/lib/registration'
import { useTranslation } from '@/i18n/useTranslation'

function RegistrationAccessFallback({ onBack }: { onBack: () => void }) {
  const { t } = useTranslation()

  return (
    <section aria-labelledby="registration-access-title">
      <p className="text-sm font-medium text-muted-foreground">
        {t('nav.registration.title')}
      </p>
      <h1
        className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
        id="registration-access-title"
      >
        {t('registration.access.title')}
      </h1>
      <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
        {t('registration.access.description')}
      </p>
      <Button className="mt-8" onClick={onBack} size="lg" type="button">
        <ArrowLeft aria-hidden="true" />
        {t('trial.backTop3')}
      </Button>
    </section>
  )
}

export function RegistrationPage() {
  const navigate = useNavigate()
  const headingRef = useRef<HTMLHeadingElement>(null)
  const [dateTouched, setDateTouched] = useState(false)
  const [participantsTouched, setParticipantsTouched] = useState(false)
  const [displayNameTouched, setDisplayNameTouched] = useState(false)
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
  const selectedTrialDate = useRegistrationStore(
    (state) => state.selectedTrialDate,
  )
  const participantCount = useRegistrationStore(
    (state) => state.participantCount,
  )
  const displayName = useRegistrationStore((state) => state.displayName)
  const setSelectedTrialDate = useRegistrationStore(
    (state) => state.setSelectedTrialDate,
  )
  const setParticipantCount = useRegistrationStore(
    (state) => state.setParticipantCount,
  )
  const setDisplayName = useRegistrationStore(
    (state) => state.setDisplayName,
  )
  const confirmDemoRegistration = useRegistrationStore(
    (state) => state.confirmDemoRegistration,
  )
  const selectedTrialContext = resolveSelectedTrialContext({
    matchingStatus,
    cityMatchResults,
    selectedResultId,
    selectedDestinationCityId,
    selectedTrialId,
  })
  const { t } = useTranslation()

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  if (!selectedTrialContext) {
    return <RegistrationAccessFallback onBack={() => navigate('/results')} />
  }

  const { result, trialDefinition } = selectedTrialContext
  const validation = getRegistrationValidation(
    {
      selectedDate: selectedTrialDate,
      participantCount,
      displayName,
    },
    trialDefinition,
  )
  const displayNameLength = displayName.trim().length
  const displayNameError =
    displayNameTouched && !validation.displayNameIsValid
      ? displayNameLength === 0
        ? t('registration.displayNameEmpty')
        : t('registration.displayNameLong')
      : undefined

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setDateTouched(true)
    setParticipantsTouched(true)
    setDisplayNameTouched(true)

    if (
      !validation.formIsValid ||
      !selectedTrialDate ||
      participantCount === null ||
      !selectedResultId
    ) {
      return
    }

    confirmDemoRegistration({
      trialId: trialDefinition.id,
      resultId: selectedResultId,
      destinationCityId: result.destinationCityId,
      selectedDate: selectedTrialDate,
      participants: participantCount,
      displayName: displayName.trim(),
    })
    navigate('/confirmation')
  }

  return (
    <section aria-labelledby="registration-title">
      <div className="border-b pb-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-medium text-muted-foreground">
            {t('registration.eyebrow')}
          </p>
          <span className="rounded-full border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
            {t('common.frontendOnlyDemo')}
          </span>
        </div>
        <h1
          className="mt-3 text-3xl font-semibold tracking-tight outline-none sm:text-4xl"
          id="registration-title"
          ref={headingRef}
          tabIndex={-1}
        >
          {t('registration.title')}
        </h1>
        <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
          {t('registration.description')}
        </p>
      </div>

      <div className="mt-8">
        <RegistrationSummary
          result={result}
          trialDefinition={trialDefinition}
        />
      </div>

      <form className="mt-10 space-y-8" noValidate onSubmit={handleSubmit}>
        <fieldset
          aria-describedby={dateTouched ? 'trial-date-error' : undefined}
        >
          <legend className="font-semibold">{t('registration.chooseDate')}</legend>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {t('registration.dateHelp')}
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {trialDefinition.dates.map((date) => (
              <DateOption
                date={date}
                key={date}
                name="trial-date"
                onSelect={(selectedDate) => {
                  setDateTouched(true)
                  setSelectedTrialDate(selectedDate)
                }}
                selected={selectedTrialDate === date}
              />
            ))}
          </div>
          {dateTouched && !validation.dateIsValid && (
            <p className="mt-2 text-sm text-destructive" id="trial-date-error">
              {t('registration.dateError')}
            </p>
          )}
        </fieldset>

        <ParticipantSelector
          capacity={trialDefinition.capacity}
          errorMessage={
            participantsTouched && !validation.participantCountIsValid
              ? t('registration.participantsError')
              : undefined
          }
          onSelect={(count) => {
            setParticipantsTouched(true)
            setParticipantCount(count)
          }}
          selectedCount={participantCount}
        />

        <div>
          <label className="font-semibold" htmlFor="display-name">
            {t('registration.displayName')}
          </label>
          <p
            className="mt-2 text-sm leading-6 text-muted-foreground"
            id="display-name-help"
          >
            {t('registration.displayNameHelp')}
          </p>
          <input
            aria-describedby={
              displayNameError
                ? 'display-name-help display-name-error'
                : 'display-name-help display-name-count'
            }
            aria-invalid={displayNameError ? 'true' : undefined}
            className="mt-3 h-11 w-full rounded-md border bg-background px-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
            id="display-name"
            maxLength={30}
            onBlur={() => setDisplayNameTouched(true)}
            onChange={(event) => setDisplayName(event.target.value)}
            placeholder={t('registration.displayNamePlaceholder')}
            type="text"
            value={displayName}
          />
          {displayNameError ? (
            <p className="mt-2 text-sm text-destructive" id="display-name-error">
              {displayNameError}
            </p>
          ) : (
            <p
              className="mt-2 text-xs text-muted-foreground"
              id="display-name-count"
            >
              {t('registration.characterCount', { count: displayName.length })}
            </p>
          )}
        </div>

        <div className="rounded-lg border bg-muted/30 p-4 text-sm leading-6 text-muted-foreground">
          {t('registration.disclaimer')}
        </div>

        <nav
          aria-label={t('nav.registration.title')}
          className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <Button
            onClick={() => navigate('/trial')}
            size="lg"
            type="button"
            variant="outline"
          >
            <ArrowLeft aria-hidden="true" />
            {t('registration.back')}
          </Button>
          <Button
            disabled={!validation.formIsValid}
            size="lg"
            type="submit"
          >
            {t('registration.confirm')}
            <ArrowRight aria-hidden="true" />
          </Button>
        </nav>
      </form>
    </section>
  )
}
