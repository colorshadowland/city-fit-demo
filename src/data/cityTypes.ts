import type { CityTypeDefinition, CityTypeId } from '@/types/cityType'

export const cityTypeOrder = [
  'urbanCareerBuilder',
  'balancedLifeExplorer',
  'secureCommunityPlanner',
] as const satisfies readonly CityTypeId[]

export const cityTypes = [
  {
    id: 'urbanCareerBuilder',
    name: 'Urban Career Builder',
    description:
      'You value access to career opportunities, professional flexibility, and efficient movement through the city.',
    primaryElements: ['career', 'mobility'],
  },
  {
    id: 'balancedLifeExplorer',
    name: 'Balanced Life Explorer',
    description:
      'You value a practical balance between living cost, comfort, services, and everyday quality of life.',
    primaryElements: ['housing', 'dailyLife'],
  },
  {
    id: 'secureCommunityPlanner',
    name: 'Secure Community Planner',
    description:
      'You value safety, belonging, family support, and a city’s ability to remain dependable during change.',
    primaryElements: ['socialFit', 'resilience'],
  },
] as const satisfies readonly CityTypeDefinition[]
