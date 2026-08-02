import { create } from 'zustand'
import type { CityTypeId, CityTypeResult } from '@/types/cityType'
import type { ElementScores } from '@/types/priority'
import type { CityFitElement } from '@/types/questionnaire'

type CityTypeState = {
  finalElementScores: ElementScores | null
  cityTypeId: CityTypeId | null
  cityTypeTopElements: [CityFitElement, CityFitElement] | null
  setCityTypeResult: (result: CityTypeResult) => void
  resetCityType: () => void
}

export const useCityTypeStore = create<CityTypeState>((set) => ({
  finalElementScores: null,
  cityTypeId: null,
  cityTypeTopElements: null,
  setCityTypeResult: (result) =>
    set({
      finalElementScores: { ...result.finalElementScores },
      cityTypeId: result.cityTypeId,
      cityTypeTopElements: [...result.topElements],
    }),
  resetCityType: () =>
    set({
      finalElementScores: null,
      cityTypeId: null,
      cityTypeTopElements: null,
    }),
}))
