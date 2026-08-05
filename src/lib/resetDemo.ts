import { useAppStore } from '@/hooks/useAppStore'
import { useCityTypeStore } from '@/hooks/useCityTypeStore'
import { useJobSelectionStore } from '@/hooks/useJobSelectionStore'
import { useMatchingStore } from '@/hooks/useMatchingStore'
import { usePriorityStore } from '@/hooks/usePriorityStore'
import { useQuestionnaireStore } from '@/hooks/useQuestionnaireStore'
import { useRegistrationStore } from '@/hooks/useRegistrationStore'

export function resetDemoJourney() {
  useRegistrationStore.getState().resetRegistration()
  useMatchingStore.getState().resetMatching()
  useCityTypeStore.getState().resetCityType()
  usePriorityStore.getState().resetPriorities()
  useQuestionnaireStore.getState().resetQuestionnaire()
  useJobSelectionStore.getState().resetJobSelection()
  useAppStore.getState().clearUserType()
}
