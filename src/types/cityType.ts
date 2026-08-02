import type { ElementScores } from '@/types/priority'
import type { CityFitElement } from '@/types/questionnaire'

export type CityTypeId =
  | 'urbanCareerBuilder'
  | 'balancedLifeExplorer'
  | 'secureCommunityPlanner'

export type CityTypeDefinition = {
  id: CityTypeId
  name: string
  description: string
  primaryElements: readonly [CityFitElement, CityFitElement]
}

export type CityTypePairScores = Record<CityTypeId, number>

export type CityTypeResult = {
  cityTypeId: CityTypeId
  name: string
  description: string
  topElements: [CityFitElement, CityFitElement]
  pairScores: CityTypePairScores
  finalElementScores: ElementScores
}
