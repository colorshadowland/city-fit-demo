import { create } from 'zustand'
import { useRegistrationStore } from '@/hooks/useRegistrationStore'
import type {
  CardSide,
  CityMatchResult,
  DestinationCityId,
  EvaluatedScenario,
  MatchingStatus,
} from '@/types/matching'

type MatchingState = {
  cityMatchResults: CityMatchResult[]
  evaluatedScenarios: EvaluatedScenario[]
  matchingStatus: MatchingStatus
  matchingStartedAt: number | null
  cardSideByResultId: Record<string, CardSide>
  selectedResultId: string | null
  selectedDestinationCityId: DestinationCityId | null
  selectedTrialId: string | null
  resetMatching: () => void
  startMatching: (startedAt: number) => void
  completeMatching: (
    cityMatchResults: CityMatchResult[],
    evaluatedScenarios: EvaluatedScenario[],
  ) => void
  flipResultCard: (resultId: string) => void
  showResultCardFront: (resultId: string) => void
  showResultCardBack: (resultId: string) => void
  selectResult: (
    resultId: string,
    destinationCityId: DestinationCityId,
  ) => void
  clearSelectedResult: () => void
  selectTrial: (trialId: string) => void
  clearSelectedTrial: () => void
}

export const useMatchingStore = create<MatchingState>((set, get) => ({
  cityMatchResults: [],
  evaluatedScenarios: [],
  matchingStatus: 'idle',
  matchingStartedAt: null,
  cardSideByResultId: {},
  selectedResultId: null,
  selectedDestinationCityId: null,
  selectedTrialId: null,
  resetMatching: () => {
    useRegistrationStore.getState().resetRegistration()
    set({
      cityMatchResults: [],
      evaluatedScenarios: [],
      matchingStatus: 'idle',
      matchingStartedAt: null,
      cardSideByResultId: {},
      selectedResultId: null,
      selectedDestinationCityId: null,
      selectedTrialId: null,
    })
  },
  startMatching: (matchingStartedAt) => {
    useRegistrationStore.getState().resetRegistration()
    set({
      cityMatchResults: [],
      evaluatedScenarios: [],
      matchingStatus: 'matching',
      matchingStartedAt,
      cardSideByResultId: {},
      selectedResultId: null,
      selectedDestinationCityId: null,
      selectedTrialId: null,
    })
  },
  completeMatching: (cityMatchResults, evaluatedScenarios) =>
    set({
      cityMatchResults: [...cityMatchResults],
      evaluatedScenarios: [...evaluatedScenarios],
      matchingStatus: 'complete',
    }),
  flipResultCard: (resultId) =>
    set((state) => ({
      cardSideByResultId: {
        ...state.cardSideByResultId,
        [resultId]:
          state.cardSideByResultId[resultId] === 'back' ? 'front' : 'back',
      },
    })),
  showResultCardFront: (resultId) =>
    set((state) => ({
      cardSideByResultId: {
        ...state.cardSideByResultId,
        [resultId]: 'front',
      },
    })),
  showResultCardBack: (resultId) =>
    set((state) => ({
      cardSideByResultId: {
        ...state.cardSideByResultId,
        [resultId]: 'back',
      },
    })),
  selectResult: (selectedResultId, selectedDestinationCityId) => {
    const resultChanged =
      get().selectedResultId !== selectedResultId ||
      get().selectedDestinationCityId !== selectedDestinationCityId

    if (resultChanged) {
      useRegistrationStore.getState().resetRegistration()
    }

    set((state) => ({
      selectedResultId,
      selectedDestinationCityId,
      selectedTrialId:
        state.selectedResultId === selectedResultId
          ? state.selectedTrialId
          : null,
    }))
  },
  clearSelectedResult: () => {
    useRegistrationStore.getState().resetRegistration()
    set({
      selectedResultId: null,
      selectedDestinationCityId: null,
      selectedTrialId: null,
    })
  },
  selectTrial: (selectedTrialId) => {
    if (get().selectedTrialId !== selectedTrialId) {
      useRegistrationStore.getState().resetRegistration()
    }

    set({ selectedTrialId })
  },
  clearSelectedTrial: () => {
    useRegistrationStore.getState().resetRegistration()
    set({ selectedTrialId: null })
  },
}))
