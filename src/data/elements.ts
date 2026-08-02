import type { PriorityElementDefinition } from '@/types/priority'
import type { CityFitElement } from '@/types/questionnaire'

export const cityFitElementOrder = [
  'housing',
  'mobility',
  'career',
  'dailyLife',
  'socialFit',
  'resilience',
] as const satisfies readonly CityFitElement[]

export const priorityElements = [
  {
    id: 'housing',
    displayName: 'Housing & Budget',
    description: 'Affordability, housing quality, and room in your budget.',
  },
  {
    id: 'mobility',
    displayName: 'Mobility',
    description: 'Commute time, reliability, and everyday transport access.',
  },
  {
    id: 'career',
    displayName: 'Career',
    description: 'Long-term opportunities and flexibility to change jobs.',
  },
  {
    id: 'dailyLife',
    displayName: 'Daily Life & Health',
    description: 'Access to shops, healthcare, culture, and leisure.',
  },
  {
    id: 'socialFit',
    displayName: 'Social Fit & Safety',
    description: 'Belonging, newcomer acceptance, and personal safety.',
  },
  {
    id: 'resilience',
    displayName: 'Family & Resilience',
    description: 'Support for family needs, emergencies, and essential services.',
  },
] satisfies PriorityElementDefinition[]
