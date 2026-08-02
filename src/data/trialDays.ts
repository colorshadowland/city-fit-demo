import type { TrialDayDefinition } from '@/types/trial'

export const trialDataNotice =
  'All dates, places, partners, capacity, and itinerary details are fictional local demo data.'

export const trialDays = [
  {
    id: 'fukuoka-trial-day-demo',
    cityId: 'fukuoka',
    title: 'Try Fukuoka for a Day',
    subtitle:
      'Test compact urban access, public transport, career connections, and everyday convenience.',
    duration: '09:30–17:00',
    capacity: 12,
    dates: ['2026-09-12', '2026-09-19'],
    partnerTypes: [
      'Local government partner',
      'Employer partner',
      'Housing partner',
      'Transit partner',
    ],
    itinerary: [
      {
        id: 'housing-check',
        time: '09:30',
        title: 'Housing Check',
        description:
          'Review a fictional compact-city home and test whether its space, rent, and daily access feel workable.',
        priorityTags: ['housing'],
      },
      {
        id: 'commute-trial',
        time: '10:30',
        title: 'Commute Trial',
        description:
          'Follow a fictional public-transport route from the residential scenario toward a central work district.',
        priorityTags: ['mobility'],
      },
      {
        id: 'daily-life-route',
        time: '12:00',
        title: 'Daily-Life Route',
        description:
          'Check ordinary shops, healthcare access, lunch options, and services along a compact urban route.',
        priorityTags: ['dailyLife'],
      },
      {
        id: 'career-ecosystem',
        time: '13:30',
        title: 'Career Ecosystem',
        description:
          'Visit a fictional employer and professional community within Fukuoka’s demo career ecosystem.',
        priorityTags: ['career'],
      },
      {
        id: 'priority-specific-stop',
        time: '15:00',
        title: 'Priority-Specific Stop',
        description:
          'Use a personalized stop to test the strongest confirmed priority.',
        priorityTags: ['housing'],
      },
      {
        id: 'reflection-and-qa',
        time: '16:30',
        title: 'Reflection and Q&A',
        description:
          'Compare the fictional day with the result’s fit reasons and practical trade-offs.',
        priorityTags: ['socialFit', 'resilience'],
      },
    ],
    demoData: true,
  },
  {
    id: 'hiroshima-trial-day-demo',
    cityId: 'hiroshima',
    title: 'Try Hiroshima for a Day',
    subtitle:
      'Test balanced housing and mobility, regional employment, everyday services, and community resilience.',
    duration: '09:30–17:00',
    capacity: 12,
    dates: ['2026-09-13', '2026-09-20'],
    partnerTypes: [
      'Local government partner',
      'Regional employer partner',
      'Housing partner',
      'Community partner',
    ],
    itinerary: [
      {
        id: 'housing-check',
        time: '09:30',
        title: 'Housing Check',
        description:
          'Compare fictional housing comfort with its rent level and connections to ordinary services.',
        priorityTags: ['housing'],
      },
      {
        id: 'commute-trial',
        time: '10:30',
        title: 'Commute Trial',
        description:
          'Test a fictional route linking the residential scenario with a regional employment district.',
        priorityTags: ['mobility'],
      },
      {
        id: 'daily-life-route',
        time: '12:00',
        title: 'Daily-Life Route',
        description:
          'Review shops, healthcare, lunch choices, and daily services along a balanced neighborhood route.',
        priorityTags: ['dailyLife'],
      },
      {
        id: 'career-ecosystem',
        time: '13:30',
        title: 'Career Ecosystem',
        description:
          'Visit a fictional regional employer or professional hub connected to the selected work context.',
        priorityTags: ['career'],
      },
      {
        id: 'priority-specific-stop',
        time: '15:00',
        title: 'Priority-Specific Stop',
        description:
          'Use a personalized stop to test the strongest confirmed priority.',
        priorityTags: ['resilience'],
      },
      {
        id: 'reflection-and-qa',
        time: '16:30',
        title: 'Reflection and Q&A',
        description:
          'Compare the fictional day with the result’s fit reasons, resilience, and community trade-offs.',
        priorityTags: ['resilience', 'socialFit'],
      },
    ],
    demoData: true,
  },
  {
    id: 'nagasaki-trial-day-demo',
    cityId: 'nagasaki',
    title: 'Try Nagasaki for a Day',
    subtitle:
      'Test community connection, housing affordability, terrain, mobility, and daily-life adaptation.',
    duration: '09:30–17:00',
    capacity: 12,
    dates: ['2026-09-14', '2026-09-21'],
    partnerTypes: [
      'Local government partner',
      'Employer partner',
      'Community partner',
      'Mobility partner',
    ],
    itinerary: [
      {
        id: 'housing-check',
        time: '09:30',
        title: 'Housing Check',
        description:
          'Review a fictional residential option for affordability, comfort, terrain, and access to essentials.',
        priorityTags: ['housing'],
      },
      {
        id: 'commute-trial',
        time: '10:30',
        title: 'Commute Trial',
        description:
          'Test a fictional route that makes terrain, transfers, and transportation dependence visible.',
        priorityTags: ['mobility'],
      },
      {
        id: 'daily-life-route',
        time: '12:00',
        title: 'Daily-Life Route',
        description:
          'Check healthcare, shopping, lunch choices, and the effort required for ordinary weekday errands.',
        priorityTags: ['dailyLife'],
      },
      {
        id: 'career-ecosystem',
        time: '13:30',
        title: 'Career Ecosystem',
        description:
          'Visit a fictional employer or professional community relevant to the selected opportunity.',
        priorityTags: ['career'],
      },
      {
        id: 'priority-specific-stop',
        time: '15:00',
        title: 'Priority-Specific Stop',
        description:
          'Use a personalized stop to test the strongest confirmed priority.',
        priorityTags: ['socialFit'],
      },
      {
        id: 'reflection-and-qa',
        time: '16:30',
        title: 'Reflection and Q&A',
        description:
          'Compare the fictional day with the result’s fit reasons, terrain, and community trade-offs.',
        priorityTags: ['socialFit', 'resilience'],
      },
    ],
    demoData: true,
  },
] satisfies TrialDayDefinition[]

export function getTrialDayByCity(cityId: TrialDayDefinition['cityId']) {
  return trialDays.find((trialDay) => trialDay.cityId === cityId) ?? null
}

export function getTrialDayById(trialId: string) {
  return trialDays.find((trialDay) => trialDay.id === trialId) ?? null
}
