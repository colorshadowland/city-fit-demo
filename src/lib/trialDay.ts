import { cityFitElementOrder, priorityElements } from '@/data/elements'
import { formatAnnualSalary, formatMonthlyRent } from '@/lib/formatters'
import type {
  CityMatchResult,
  HiddenRisk,
} from '@/types/matching'
import type { CityFitElement } from '@/types/questionnaire'
import type {
  TrialAttentionPoint,
  TrialDayDefinition,
  TrialItineraryItem,
} from '@/types/trial'
import { getCityName, getElementCopy, getJobCopy, getScenarioCopy, getTrialCopy } from '@/i18n/domain'
import type { Translator } from '@/i18n/translations'
import type { Language } from '@/types/app'

function getElementOrder(element: CityFitElement) {
  return cityFitElementOrder.indexOf(element)
}

function getElementLabel(element: CityFitElement, t?: Translator) {
  const definition = priorityElements.find((candidate) => candidate.id === element)

  if (!definition) return element
  return t ? getElementCopy(definition, t).displayName : definition.displayName
}

function getStrongestSelectedPriority(
  selectedPriorities: CityFitElement[],
  result: CityMatchResult,
) {
  const weightByElement = new Map(
    result.bestScenario.contributions.map((contribution) => [
      contribution.element,
      contribution.userWeight,
    ]),
  )

  return [...selectedPriorities].sort(
    (first, second) =>
      (weightByElement.get(second) ?? 0) -
        (weightByElement.get(first) ?? 0) ||
      getElementOrder(first) - getElementOrder(second),
  )[0]
}

export function buildPrioritySpecificActivity(
  selectedPriorities: CityFitElement[],
  selectedResult: CityMatchResult,
  trialDefinition: TrialDayDefinition,
  t?: Translator,
): TrialItineraryItem {
  const strongestPriority =
    getStrongestSelectedPriority(selectedPriorities, selectedResult) ??
    'housing'
  const scenario = selectedResult.bestScenario
  const translate = t ?? ((_key, _values, fallback) => fallback ?? _key)
  const jobCopy = getJobCopy(scenario.jobContext, translate)
  const scenarioCopy = getScenarioCopy(scenario.livingScenario, translate)
  const cityName = getCityName(
    selectedResult.destinationCityId,
    selectedResult.destinationCityName,
    translate,
  )
  const trialCopy = getTrialCopy(trialDefinition, translate)
  const descriptionByElement: Record<CityFitElement, string> = {
    housing: translate('trial.priority.housing', {
      area: scenarioCopy.areaName,
      role: jobCopy.roleTitle,
    }),
    mobility: translate('trial.priority.mobility', {
      area: scenarioCopy.areaName,
      minutes: scenario.livingScenario.commuteMinutes,
    }),
    career: translate('trial.priority.career', { role: jobCopy.roleTitle }),
    dailyLife: translate('trial.priority.dailyLife', { city: cityName }),
    socialFit: translate('trial.priority.socialFit', { trial: trialCopy.title }),
    resilience: translate('trial.priority.resilience', { city: cityName }),
  }

  return {
    id: 'priority-specific-stop',
    time: '15:00',
    title: translate('trial.activity.priority-specific-stop.title'),
    description: descriptionByElement[strongestPriority],
    priorityTags: [strongestPriority],
  }
}

export function buildPersonalizedTrialItinerary(
  selectedPriorities: CityFitElement[],
  selectedResult: CityMatchResult,
  trialDefinition: TrialDayDefinition,
  t?: Translator,
  language: Language = 'en',
): TrialItineraryItem[] {
  const scenario = selectedResult.bestScenario
  const priorityActivity = buildPrioritySpecificActivity(
    selectedPriorities,
    selectedResult,
    trialDefinition,
    t,
  )
  const translate = t ?? ((_key, _values, fallback) => fallback ?? _key)
  const jobCopy = getJobCopy(scenario.jobContext, translate)
  const scenarioCopy = getScenarioCopy(scenario.livingScenario, translate)

  return trialDefinition.itinerary.map((item) => {
    if (item.id === 'priority-specific-stop') return priorityActivity

    if (item.id === 'housing-check') {
      return {
        ...item,
        title: translate(`trial.activity.${item.id}.title`, undefined, item.title),
        description: translate('trial.activity.housing.personalized', {
          area: scenarioCopy.areaName,
          rent: formatMonthlyRent(scenario.livingScenario.monthlyRent, language),
          burden: scenario.rentBurdenPercent,
          salary: formatAnnualSalary(scenario.jobContext.annualSalary, language),
        }),
      }
    }

    if (item.id === 'commute-trial') {
      return {
        ...item,
        title: translate(`trial.activity.${item.id}.title`, undefined, item.title),
        description: translate('trial.activity.commute.personalized', {
          area: scenarioCopy.areaName,
          minutes: scenario.livingScenario.commuteMinutes,
        }),
      }
    }

    if (item.id === 'career-ecosystem') {
      return {
        ...item,
        title: translate(`trial.activity.${item.id}.title`, undefined, item.title),
        description: translate('trial.activity.career.personalized', {
          base: translate('trial.activity.career.base'),
          role: jobCopy.roleTitle,
        }),
      }
    }

    if (item.id === 'reflection-and-qa') {
      return {
        ...item,
        title: translate(`trial.activity.${item.id}.title`, undefined, item.title),
        description: translate('trial.activity.reflection.personalized', {
          match: selectedResult.matchScore,
        }),
        priorityTags: [...selectedPriorities],
      }
    }

    return {
      ...item,
      title: translate(`trial.activity.${item.id}.title`, undefined, item.title),
      description: translate(
        `trial.activity.${item.id}.description`,
        undefined,
        item.description,
      ),
      priorityTags: [...item.priorityTags],
    }
  })
}

export function buildTrialAttentionPoints(
  hiddenRisks: HiddenRisk[],
  selectedResult: CityMatchResult,
  t?: Translator,
): TrialAttentionPoint[] {
  const scenario = selectedResult.bestScenario
  const translate = t ?? ((_key, _values, fallback) => fallback ?? _key)
  const scenarioCopy = getScenarioCopy(scenario.livingScenario, translate)
  const jobCopy = getJobCopy(scenario.jobContext, translate)

  return hiddenRisks.slice(0, 3).map((risk) => {
    const promptByElement: Record<CityFitElement, string> = {
      housing: translate('trial.attention.housing', {
        burden: scenario.rentBurdenPercent,
      }),
      mobility: risk.id.includes('transportation')
        ? translate('trial.attention.transport', { area: scenarioCopy.areaName })
        : translate('trial.attention.mobility', {
            minutes: scenario.livingScenario.commuteMinutes,
          }),
      career: translate('trial.attention.career', { role: jobCopy.roleTitle }),
      dailyLife: translate('trial.attention.dailyLife'),
      socialFit: translate('trial.attention.socialFit'),
      resilience: translate('trial.attention.resilience'),
    }

    return {
      id: risk.id,
      title: risk.title,
      prompt: promptByElement[risk.element],
      priorityTag: risk.element,
    }
  })
}

export function getPriorityLabel(element: CityFitElement, t?: Translator) {
  return getElementLabel(element, t)
}
