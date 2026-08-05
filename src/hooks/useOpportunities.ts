import { getOpportunitiesForUserType } from '@/data/opportunities'
import { useAppStore } from '@/hooks/useAppStore'

export function useOpportunities() {
  const userType = useAppStore((state) => state.userType)

  return {
    userType,
    opportunities: getOpportunitiesForUserType(userType),
  }
}
