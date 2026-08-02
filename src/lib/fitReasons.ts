import { cityFitElementOrder, priorityElements } from '@/data/elements'
import type {
  CityMatchResult,
  FormattedFitReason,
} from '@/types/matching'
import type { CityFitElement } from '@/types/questionnaire'

const explanationByElement: Record<
  CityFitElement,
  (result: CityMatchResult) => string
> = {
  housing: (result) =>
    `Your salary produces a modeled rent burden of ${result.bestScenario.rentBurdenPercent}% in this scenario.`,
  mobility: (result) =>
    `The scenario models a ${result.bestScenario.livingScenario.commuteMinutes}-minute one-way commute.`,
  career: (result) =>
    `The modeled destination scores well for career access around your selected ${result.bestScenario.jobContext.roleTitle} opportunity.`,
  dailyLife: () =>
    'The scenario scores well for services and everyday convenience.',
  socialFit: () =>
    'The scenario supports safety and newcomer comfort.',
  resilience: () =>
    'The scenario performs well for family support and service continuity.',
}

export function formatFitReasons(
  result: CityMatchResult,
): FormattedFitReason[] {
  return [...result.bestScenario.contributions]
    .sort((first, second) => {
      const contributionDifference =
        second.weightedContribution - first.weightedContribution

      if (contributionDifference !== 0) return contributionDifference

      return (
        cityFitElementOrder.indexOf(first.element) -
        cityFitElementOrder.indexOf(second.element)
      )
    })
    .slice(0, 3)
    .map((contribution) => ({
      element: contribution.element,
      label:
        priorityElements.find(
          (element) => element.id === contribution.element,
        )?.displayName ?? contribution.element,
      explanation: explanationByElement[contribution.element](result),
      scenarioScore: contribution.scenarioScore,
      weightedContribution: contribution.weightedContribution,
    }))
}
