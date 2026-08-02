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

function getElementOrder(element: CityFitElement) {
  return cityFitElementOrder.indexOf(element)
}

function getElementLabel(element: CityFitElement) {
  return (
    priorityElements.find((definition) => definition.id === element)
      ?.displayName ?? element
  )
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
): TrialItineraryItem {
  const strongestPriority =
    getStrongestSelectedPriority(selectedPriorities, selectedResult) ??
    'housing'
  const scenario = selectedResult.bestScenario
  const descriptionByElement: Record<CityFitElement, string> = {
    housing: `Compare two fictional residential options around ${scenario.livingScenario.areaName} within the salary range modeled for ${scenario.jobContext.roleTitle}.`,
    mobility: `Test an alternative route from ${scenario.livingScenario.areaName} and compare its transfers with the modeled ${scenario.livingScenario.commuteMinutes}-minute commute.`,
    career: `Visit a fictional industry hub or professional community relevant to ${scenario.jobContext.roleTitle}.`,
    dailyLife: `Check healthcare, shopping, leisure, and weekday services around the ${selectedResult.destinationCityName} scenario.`,
    socialFit: `Visit a fictional community-support and newcomer-information location connected to ${trialDefinition.title}.`,
    resilience: `Review fictional disaster preparedness, family support, and service-continuity information for ${selectedResult.destinationCityName}.`,
  }

  return {
    id: 'priority-specific-stop',
    time: '15:00',
    title: 'Priority-Specific Stop',
    description: descriptionByElement[strongestPriority],
    priorityTags: [strongestPriority],
  }
}

export function buildPersonalizedTrialItinerary(
  selectedPriorities: CityFitElement[],
  selectedResult: CityMatchResult,
  trialDefinition: TrialDayDefinition,
): TrialItineraryItem[] {
  const scenario = selectedResult.bestScenario
  const priorityActivity = buildPrioritySpecificActivity(
    selectedPriorities,
    selectedResult,
    trialDefinition,
  )

  return trialDefinition.itinerary.map((item) => {
    if (item.id === 'priority-specific-stop') return priorityActivity

    if (item.id === 'housing-check') {
      return {
        ...item,
        description: `Visit ${scenario.livingScenario.areaName}, where the fictional ${formatMonthlyRent(scenario.livingScenario.monthlyRent)} monthly rent produces a modeled ${scenario.rentBurdenPercent}% rent burden for the selected ${formatAnnualSalary(scenario.jobContext.annualSalary)} salary.`,
      }
    }

    if (item.id === 'commute-trial') {
      return {
        ...item,
        description: `Travel from ${scenario.livingScenario.areaName} toward a fictional work district and test the modeled ${scenario.livingScenario.commuteMinutes}-minute one-way commute.`,
      }
    }

    if (item.id === 'career-ecosystem') {
      return {
        ...item,
        description: `${item.description} Use the visit to test career flexibility around the selected ${scenario.jobContext.roleTitle} context.`,
      }
    }

    if (item.id === 'reflection-and-qa') {
      return {
        ...item,
        description: `Compare the day with the ${selectedResult.matchScore}% City Fit result, its fit reasons, and the trade-offs you observed.`,
        priorityTags: [...selectedPriorities],
      }
    }

    return { ...item, priorityTags: [...item.priorityTags] }
  })
}

export function buildTrialAttentionPoints(
  hiddenRisks: HiddenRisk[],
  selectedResult: CityMatchResult,
): TrialAttentionPoint[] {
  const scenario = selectedResult.bestScenario

  return hiddenRisks.slice(0, 3).map((risk) => {
    const promptByElement: Record<CityFitElement, string> = {
      housing: `Compare the ${scenario.rentBurdenPercent}% modeled rent burden with the actual space, condition, and convenience of the fictional housing stop.`,
      mobility: risk.id.includes('transportation')
        ? `Observe whether everyday travel from ${scenario.livingScenario.areaName} would require more car use than preferred.`
        : `Test whether the ${scenario.livingScenario.commuteMinutes}-minute one-way commute still feels acceptable during an ordinary weekday routine.`,
      career: `Ask whether the fictional local career ecosystem would support a future change beyond the selected ${scenario.jobContext.roleTitle} opportunity.`,
      dailyLife:
        'Check whether healthcare, shopping, lunch, leisure, and weekday services feel practical rather than merely nearby.',
      socialFit:
        'Notice how comfortable and understandable the residential environment feels from a newcomer’s perspective.',
      resilience:
        'Review whether the fictional family-support, emergency, and service-continuity information feels dependable enough.',
    }

    return {
      id: risk.id,
      title: risk.title,
      prompt: promptByElement[risk.element],
      priorityTag: risk.element,
    }
  })
}

export function getPriorityLabel(element: CityFitElement) {
  return getElementLabel(element)
}
