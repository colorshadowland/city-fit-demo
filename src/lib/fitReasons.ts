import { cityFitElementOrder, priorityElements } from '@/data/elements'
import type {
  CityMatchResult,
  FormattedFitReason,
} from '@/types/matching'
import type { CityFitElement } from '@/types/questionnaire'
import { getElementCopy, getJobCopy } from '@/i18n/domain'
import type { Translator } from '@/i18n/translations'

const explanationByElement: Record<
  CityFitElement,
  (result: CityMatchResult, t: Translator) => string
> = {
  housing: (result, t) =>
    t('fit.housing', { burden: result.bestScenario.rentBurdenPercent }),
  mobility: (result, t) =>
    t('fit.mobility', {
      minutes: result.bestScenario.livingScenario.commuteMinutes,
    }),
  career: (result, t) =>
    t('fit.career', {
      role: getJobCopy(result.bestScenario.jobContext, t).roleTitle,
    }),
  dailyLife: (_result, t) => t('fit.dailyLife'),
  socialFit: (_result, t) => t('fit.socialFit'),
  resilience: (_result, t) => t('fit.resilience'),
}

export function formatFitReasons(
  result: CityMatchResult,
  t: Translator,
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
      label: (() => {
        const element = priorityElements.find(
          (definition) => definition.id === contribution.element,
        )

        return element
          ? getElementCopy(element, t).displayName
          : contribution.element
      })(),
      explanation: explanationByElement[contribution.element](result, t),
      scenarioScore: contribution.scenarioScore,
      weightedContribution: contribution.weightedContribution,
    }))
}
