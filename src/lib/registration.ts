import { getTrialDayById } from '@/data/trialDays'
import { hasValidResults, isDestinationCityId } from '@/lib/resultValidation'
import type {
  CityMatchResult,
  DestinationCityId,
  MatchingStatus,
} from '@/types/matching'
import type { DemoRegistration } from '@/types/registration'
import type { TrialDayDefinition } from '@/types/trial'

export const participantOptions = [1, 2, 3, 4] as const

export type SelectedTrialContext = {
  result: CityMatchResult
  destinationCityId: DestinationCityId
  trialDefinition: TrialDayDefinition
}

type TrialSelectionInput = {
  matchingStatus: MatchingStatus
  cityMatchResults: CityMatchResult[]
  selectedResultId: string | null
  selectedDestinationCityId: DestinationCityId | null
  selectedTrialId: string | null
}

type RegistrationValues = {
  selectedDate: string | null
  participantCount: number | null
  displayName: string
}

export function resolveSelectedTrialContext({
  matchingStatus,
  cityMatchResults,
  selectedResultId,
  selectedDestinationCityId,
  selectedTrialId,
}: TrialSelectionInput): SelectedTrialContext | null {
  if (
    !hasValidResults(matchingStatus, cityMatchResults) ||
    selectedResultId === null ||
    selectedDestinationCityId === null ||
    !isDestinationCityId(selectedDestinationCityId) ||
    selectedTrialId === null
  ) {
    return null
  }

  const result = cityMatchResults.find(
    (candidate) => candidate.bestScenario.evaluationId === selectedResultId,
  )
  const trialDefinition = getTrialDayById(selectedTrialId)

  if (
    !result ||
    !trialDefinition ||
    result.destinationCityId !== selectedDestinationCityId ||
    result.bestScenario.destinationCityId !== selectedDestinationCityId ||
    trialDefinition.cityId !== selectedDestinationCityId
  ) {
    return null
  }

  return {
    result,
    destinationCityId: selectedDestinationCityId,
    trialDefinition,
  }
}

export function isValidDisplayName(displayName: string) {
  const characterCount = displayName.trim().length

  return characterCount >= 1 && characterCount <= 30
}

export function getRegistrationValidation(
  values: RegistrationValues,
  trialDefinition: TrialDayDefinition,
) {
  const dateIsValid =
    values.selectedDate !== null &&
    trialDefinition.dates.includes(values.selectedDate)
  const participantCountIsValid =
    values.participantCount !== null &&
    participantOptions.some((count) => count === values.participantCount) &&
    values.participantCount <= trialDefinition.capacity
  const displayNameIsValid = isValidDisplayName(values.displayName)

  return {
    dateIsValid,
    participantCountIsValid,
    displayNameIsValid,
    formIsValid:
      dateIsValid && participantCountIsValid && displayNameIsValid,
  }
}

export function isValidConfirmedRegistration(
  registration: DemoRegistration | null,
  context: SelectedTrialContext,
) {
  if (!registration || registration.status !== 'confirmed_demo') return false

  return (
    registration.trialId === context.trialDefinition.id &&
    registration.resultId === context.result.bestScenario.evaluationId &&
    registration.destinationCityId === context.destinationCityId &&
    context.trialDefinition.dates.includes(registration.selectedDate) &&
    participantOptions.some(
      (participantCount) => participantCount === registration.participants,
    ) &&
    registration.participants <= context.trialDefinition.capacity &&
    isValidDisplayName(registration.displayName)
  )
}
