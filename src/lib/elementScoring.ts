import { cityFitElementOrder } from '@/data/elements'
import type { ElementScores } from '@/types/priority'
import type {
  CityFitElement,
  Question,
  QuestionId,
  QuestionnaireAnswer,
} from '@/types/questionnaire'

function createEmptyElementScores(): ElementScores {
  return {
    housing: 0,
    mobility: 0,
    career: 0,
    dailyLife: 0,
    socialFit: 0,
    resilience: 0,
  }
}

export function calculateElementScores(
  answers: Partial<Record<QuestionId, QuestionnaireAnswer>>,
  questionDefinitions: Question[],
): ElementScores {
  const scores = createEmptyElementScores()

  for (const question of questionDefinitions) {
    const answer = answers[question.id]
    const selectedOption = question.options.find(
      (option) => option.id === answer?.optionId,
    )

    if (selectedOption) {
      scores[selectedOption.element] += selectedOption.score
    }
  }

  return scores
}

export function getDefaultPriorities(
  scores: ElementScores,
  selectionCount = 4,
): CityFitElement[] {
  return rankElementsByScore(scores).slice(0, selectionCount)
}

export function rankElementsByScore(
  scores: ElementScores,
): CityFitElement[] {
  return [...cityFitElementOrder].sort((first, second) => {
    const scoreDifference = scores[second] - scores[first]

    if (scoreDifference !== 0) return scoreDifference

    return (
      cityFitElementOrder.indexOf(first) -
      cityFitElementOrder.indexOf(second)
    )
  })
}
