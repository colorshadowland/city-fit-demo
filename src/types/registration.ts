import type { DestinationCityId } from '@/types/matching'

export type RegistrationStatus = 'idle' | 'confirmed_demo'

export type DemoRegistration = {
  trialId: string
  resultId: string
  destinationCityId: DestinationCityId
  selectedDate: string
  participants: number
  displayName: string
  status: RegistrationStatus
}

export type DemoRegistrationInput = Omit<DemoRegistration, 'status'>
