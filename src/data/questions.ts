import type {
  Question,
  RiskTreatmentOption,
} from '@/types/questionnaire'

export const questions = [
  {
    id: 'q1',
    prompt: 'When comparing jobs in different cities, what would you least want to sacrifice?',
    options: [
      {
        id: 'q1-a',
        label: 'A',
        text: 'Affordable and comfortable housing',
        element: 'housing',
        score: 3,
      },
      {
        id: 'q1-b',
        label: 'B',
        text: 'A short and reliable commute',
        element: 'mobility',
        score: 3,
      },
      {
        id: 'q1-c',
        label: 'C',
        text: 'Long-term career opportunities',
        element: 'career',
        score: 3,
      },
    ],
  },
  {
    id: 'q2',
    prompt: 'What makes a city feel comfortable in everyday life?',
    options: [
      {
        id: 'q2-a',
        label: 'A',
        text: 'Convenient shops, healthcare, and services',
        element: 'dailyLife',
        score: 3,
      },
      {
        id: 'q2-b',
        label: 'B',
        text: 'Feeling safe and accepted as a newcomer',
        element: 'socialFit',
        score: 3,
      },
      {
        id: 'q2-c',
        label: 'C',
        text: 'Enough living space without spending too much',
        element: 'housing',
        score: 3,
      },
    ],
  },
  {
    id: 'q3',
    prompt: 'What would make you willing to stay in a city for several years?',
    options: [
      {
        id: 'q3-a',
        label: 'A',
        text: 'Multiple future job options',
        element: 'career',
        score: 3,
      },
      {
        id: 'q3-b',
        label: 'B',
        text: 'A sense of community and belonging',
        element: 'socialFit',
        score: 3,
      },
      {
        id: 'q3-c',
        label: 'C',
        text: 'Reliable services during emergencies',
        element: 'resilience',
        score: 3,
      },
    ],
  },
  {
    id: 'q4',
    prompt: 'Which situation would make you reject a living option most quickly?',
    definesRiskElement: true,
    options: [
      {
        id: 'q4-a',
        label: 'A',
        text: 'Rent consumes too much of my take-home pay',
        element: 'housing',
        score: 3,
      },
      {
        id: 'q4-b',
        label: 'B',
        text: 'The commute is too long or unreliable',
        element: 'mobility',
        score: 3,
      },
      {
        id: 'q4-c',
        label: 'C',
        text: 'The residential area or regular commute feels unsafe',
        element: 'socialFit',
        score: 3,
      },
    ],
  },
  {
    id: 'q5',
    prompt: 'Outside work, what kind of environment matters most?',
    options: [
      {
        id: 'q5-a',
        label: 'A',
        text: 'Shops, healthcare, culture, and leisure nearby',
        element: 'dailyLife',
        score: 3,
      },
      {
        id: 'q5-b',
        label: 'B',
        text: 'Stable essential services and disaster preparedness',
        element: 'resilience',
        score: 3,
      },
      {
        id: 'q5-c',
        label: 'C',
        text: 'Being able to travel without depending on a car',
        element: 'mobility',
        score: 3,
      },
    ],
  },
  {
    id: 'q6',
    prompt: 'Which future change should your city be able to support?',
    options: [
      {
        id: 'q6-a',
        label: 'A',
        text: 'Changing jobs without leaving the city',
        element: 'career',
        score: 3,
      },
      {
        id: 'q6-b',
        label: 'B',
        text: 'Starting a family or caring for relatives',
        element: 'resilience',
        score: 3,
      },
      {
        id: 'q6-c',
        label: 'C',
        text: 'Maintaining a satisfying life outside work',
        element: 'dailyLife',
        score: 3,
      },
    ],
  },
] satisfies Question[]

export const riskTreatmentPrompt = 'How should City Fit handle this risk?'

export const riskTreatmentOptions = [
  {
    value: 'exclude',
    label: 'EXCLUDE',
    description:
      'This is a deal-breaker. Remove only unsuitable living scenarios before ranking.',
  },
  {
    value: 'warn',
    label: 'WARN',
    description:
      'I still want to compare. Keep the scenario and highlight the risk on the card back.',
  },
] satisfies RiskTreatmentOption[]
