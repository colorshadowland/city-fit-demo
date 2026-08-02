import { create } from 'zustand'
import type {
  DemoRegistration,
  DemoRegistrationInput,
  RegistrationStatus,
} from '@/types/registration'

type RegistrationState = {
  selectedTrialDate: string | null
  participantCount: number | null
  displayName: string
  registrationStatus: RegistrationStatus
  demoRegistration: DemoRegistration | null
  setSelectedTrialDate: (date: string) => void
  setParticipantCount: (count: number) => void
  setDisplayName: (name: string) => void
  confirmDemoRegistration: (registration: DemoRegistrationInput) => void
  resetRegistration: () => void
}

const initialRegistrationState = {
  selectedTrialDate: null,
  participantCount: null,
  displayName: '',
  registrationStatus: 'idle' as const,
  demoRegistration: null,
}

export const useRegistrationStore = create<RegistrationState>((set) => ({
  ...initialRegistrationState,
  setSelectedTrialDate: (selectedTrialDate) =>
    set({
      selectedTrialDate,
      registrationStatus: 'idle',
      demoRegistration: null,
    }),
  setParticipantCount: (participantCount) =>
    set({
      participantCount,
      registrationStatus: 'idle',
      demoRegistration: null,
    }),
  setDisplayName: (displayName) =>
    set({
      displayName,
      registrationStatus: 'idle',
      demoRegistration: null,
    }),
  confirmDemoRegistration: (registration) =>
    set({
      selectedTrialDate: registration.selectedDate,
      participantCount: registration.participants,
      displayName: registration.displayName.trim(),
      registrationStatus: 'confirmed_demo',
      demoRegistration: {
        ...registration,
        displayName: registration.displayName.trim(),
        status: 'confirmed_demo',
      },
    }),
  resetRegistration: () => set(initialRegistrationState),
}))
