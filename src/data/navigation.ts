export type FlowStep = {
  path: string
  titleKey: string
}

export const flowSteps = [
  {
    path: '/jobs',
    titleKey: 'nav.jobs.title',
  },
  {
    path: '/city-fit',
    titleKey: 'nav.cityFit.title',
  },
  {
    path: '/questionnaire',
    titleKey: 'nav.questionnaire.title',
  },
  {
    path: '/priorities',
    titleKey: 'nav.priorities.title',
  },
  {
    path: '/city-type',
    titleKey: 'nav.cityType.title',
  },
  {
    path: '/matching',
    titleKey: 'nav.matching.title',
  },
  {
    path: '/results',
    titleKey: 'nav.results.title',
  },
  {
    path: '/trial',
    titleKey: 'nav.trial.title',
  },
  {
    path: '/registration',
    titleKey: 'nav.registration.title',
  },
  {
    path: '/confirmation',
    titleKey: 'nav.confirmation.title',
  },
] satisfies FlowStep[]
