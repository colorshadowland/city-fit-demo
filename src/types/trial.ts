import type { DestinationCityId } from '@/types/matching'
import type { CityFitElement } from '@/types/questionnaire'

export type TrialPriorityTag = CityFitElement

export type TrialPartnerType =
  | 'Local government partner'
  | 'Employer partner'
  | 'Regional employer partner'
  | 'Housing partner'
  | 'Transit partner'
  | 'Community partner'
  | 'Mobility partner'

export type TrialActivity = {
  id: string
  time: string
  title: string
  description: string
}

export type TrialItineraryItem = TrialActivity & {
  priorityTags: TrialPriorityTag[]
}

export type TrialDayDefinition = {
  id: string
  cityId: DestinationCityId
  title: string
  subtitle: string
  duration: '09:30–17:00'
  capacity: 12
  dates: string[]
  partnerTypes: TrialPartnerType[]
  itinerary: TrialItineraryItem[]
  demoData: true
}

export type TrialAttentionPoint = {
  id: string
  title: string
  prompt: string
  priorityTag: TrialPriorityTag
}
