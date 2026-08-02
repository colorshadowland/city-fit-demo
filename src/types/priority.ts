import type { CityFitElement } from '@/types/questionnaire'

export type ElementScores = Record<CityFitElement, number>

export type PriorityElementDefinition = {
  id: CityFitElement
  displayName: string
  description: string
}
