export type FlowStep = {
  path: string
  title: string
  description: string
}

export const flowSteps = [
  {
    path: '/jobs',
    title: 'Job Comparison',
    description: 'This step will introduce job options for comparison.',
  },
  {
    path: '/city-fit',
    title: 'City Fit Entry',
    description: 'This step will introduce the City Fit decision process.',
  },
  {
    path: '/questionnaire',
    title: 'Questionnaire',
    description: 'This step will collect your city preferences.',
  },
  {
    path: '/priorities',
    title: 'Priority Confirmation',
    description: 'This step will confirm which city factors matter most.',
  },
  {
    path: '/city-type',
    title: 'City Type',
    description: 'This step will present the city type that fits your priorities.',
  },
  {
    path: '/matching',
    title: 'Matching',
    description: 'This step will prepare your city recommendations.',
  },
  {
    path: '/results',
    title: 'Results',
    description: 'This step will present your recommended cities.',
  },
  {
    path: '/trial',
    title: 'Trial Day',
    description: 'This step will outline a sample day in your chosen city.',
  },
  {
    path: '/registration',
    title: 'Registration',
    description: 'This step will collect mock registration details.',
  },
  {
    path: '/confirmation',
    title: 'Confirmation',
    description: 'This step will confirm completion of the demo journey.',
  },
] satisfies FlowStep[]
