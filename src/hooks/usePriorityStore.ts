import { create } from 'zustand'
import { getDefaultPriorities } from '@/lib/elementScoring'
import type { TravelPreference, UserConstraints } from '@/types/constraints'
import type { ElementScores } from '@/types/priority'
import type { CityFitElement } from '@/types/questionnaire'

type PriorityState = UserConstraints & {
  rawElementScores: ElementScores
  selectedPriorities: CityFitElement[]
  hasInitialized: boolean
  priorityStep: 1 | 2
  initializePriorities: (scores: ElementScores) => void
  setSelectedPriorities: (priorities: CityFitElement[]) => void
  togglePriority: (element: CityFitElement) => void
  setPriorityStep: (step: 1 | 2) => void
  setMaxRentBurdenPercent: (percent: number) => void
  setMaxCommuteMinutes: (minutes: number) => void
  setTravelPreference: (preference: TravelPreference) => void
  resetPriorities: () => void
}

const maximumPriorities = 4

const emptyElementScores: ElementScores = {
  housing: 0,
  mobility: 0,
  career: 0,
  dailyLife: 0,
  socialFit: 0,
  resilience: 0,
}

export const usePriorityStore = create<PriorityState>((set) => ({
  rawElementScores: emptyElementScores,
  selectedPriorities: [],
  hasInitialized: false,
  priorityStep: 1,
  maxRentBurdenPercent: null,
  maxCommuteMinutes: null,
  travelPreference: null,
  initializePriorities: (rawElementScores) =>
    set((state) => ({
      rawElementScores,
      selectedPriorities: state.hasInitialized
        ? state.selectedPriorities
        : getDefaultPriorities(rawElementScores, maximumPriorities),
      hasInitialized: true,
    })),
  setSelectedPriorities: (selectedPriorities) =>
    set({ selectedPriorities: [...selectedPriorities], hasInitialized: true }),
  togglePriority: (element) =>
    set((state) => {
      if (state.selectedPriorities.includes(element)) {
        return {
          selectedPriorities: state.selectedPriorities.filter(
            (priority) => priority !== element,
          ),
        }
      }

      if (state.selectedPriorities.length >= maximumPriorities) return state

      return {
        selectedPriorities: [...state.selectedPriorities, element],
      }
    }),
  setPriorityStep: (priorityStep) => set({ priorityStep }),
  setMaxRentBurdenPercent: (maxRentBurdenPercent) =>
    set({ maxRentBurdenPercent }),
  setMaxCommuteMinutes: (maxCommuteMinutes) => set({ maxCommuteMinutes }),
  setTravelPreference: (travelPreference) => set({ travelPreference }),
  resetPriorities: () =>
    set({
      rawElementScores: { ...emptyElementScores },
      selectedPriorities: [],
      hasInitialized: false,
      priorityStep: 1,
      maxRentBurdenPercent: null,
      maxCommuteMinutes: null,
      travelPreference: null,
    }),
}))
