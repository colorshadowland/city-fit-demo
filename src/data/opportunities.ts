import { internalOpportunities } from '@/data/internalOpportunities'
import { jobs } from '@/data/jobs'
import type { UserType } from '@/types/app'

export function getOpportunitiesForUserType(userType: UserType | null) {
  return userType === 'internal' ? internalOpportunities : jobs
}
