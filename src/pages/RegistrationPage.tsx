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
      <p className="cf-eyebrow">{t('nav.registration.title')}</p>
      <h1
        className="cf-page-title"
        id="registration-access-title"
      >
        {t('registration.access.title')}
      </h1>
      <p className="cf-lead">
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
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="cf-eyebrow">
            {t('registration.eyebrow')}
          </p>
          <span className="cf-meta-badge">
            {t('common.frontendOnlyDemo')}
          </span>
        </div>
        <h1
          className="mt-4 text-4xl font-semibold leading-[1.02] tracking-[-0.05em] outline-none sm:text-6xl"
          id="registration-title"
          ref={headingRef}
          tabIndex={-1}
        >
          {t('registration.title')}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
          {t('registration.description')}
        </p>
      </div>

      <div className="mt-8">
        <RegistrationSummary
          result={result}
          trialDefinition={trialDefinition}
        />
      </div>

      <form className="cf-surface mt-10 space-y-9 p-6 sm:p-8" noValidate onSubmit={handleSubmit}>
        <fieldset
          aria-describedby={dateTouched ? 'trial-date-error' : undefined}
        >
          <legend className="text-lg font-semibold tracking-[-0.02em]">
            {t('registration.chooseDate')}
          </legend>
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
            className="mt-3 h-12 w-full rounded-xl border border-input bg-background px-4 text-base shadow-[var(--shadow-1)] outline-none transition-[border-color,box-shadow] placeholder:text-muted-foreground focus-visible:border-primary/60 focus-visible:ring-3 focus-visible:ring-ring/25 disabled:cursor-not-allowed disabled:opacity-50"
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

        <div className="rounded-xl border border-primary/15 bg-primary/[0.045] p-5 text-sm leading-6 text-muted-foreground">
          {t('registration.disclaimer')}
        </div>

        <nav
          aria-label={t('nav.registration.title')}
          className="cf-navigation"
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
