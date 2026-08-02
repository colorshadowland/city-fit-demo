import { cityTypes, cityTypeOrder } from '@/data/cityTypes'
import { rankElementsByScore } from '@/lib/elementScoring'
import type {
  CityTypeDefinition,
  CityTypePairScores,
  CityTypeResult,
} from '@/types/cityType'
import type { ElementScores } from '@/types/priority'
import type { CityFitElement } from '@/types/questionnaire'

const priorityBonus = 2

export function applyPriorityBonus(
  rawScores: ElementScores,
  selectedPriorities: CityFitElement[],
): ElementScores {
  const finalScores = { ...rawScores }

  for (const priority of new Set(selectedPriorities)) {
    finalScores[priority] += priorityBonus
  }

  return finalScores
}

function calculatePairScore(
  definition: CityTypeDefinition,
  scores: ElementScores,
) {
  const [firstElement, secondElement] = definition.primaryElements

  return scores[firstElement] + scores[secondElement]
}

function hasSameElements(
  firstPair: readonly CityFitElement[],
  secondPair: readonly CityFitElement[],
) {
  return (
    firstPair.length === secondPair.length &&
    firstPair.every((element) => secondPair.includes(element))
  )
}

export function determineCityType(
  finalElementScores: ElementScores,
): CityTypeResult {
  const rankedElements = rankElementsByScore(finalElementScores)
  const topElements: [CityFitElement, CityFitElement] = [
    rankedElements[0],
    rankedElements[1],
  ]
  const pairScores = Object.fromEntries(
    cityTypes.map((definition) => [
      definition.id,
      calculatePairScore(definition, finalElementScores),
    ]),
  ) as CityTypePairScores

  const exactMatch = cityTypes.find((definition) =>
    hasSameElements(definition.primaryElements, topElements),
  )
  const fallbackMatch = [...cityTypes].sort((first, second) => {
    const pairScoreDifference = pairScores[second.id] - pairScores[first.id]

    if (pairScoreDifference !== 0) return pairScoreDifference

    return (
      cityTypeOrder.indexOf(first.id) - cityTypeOrder.indexOf(second.id)
    )
  })[0]
  const selectedType = exactMatch ?? fallbackMatch

  return {
    cityTypeId: selectedType.id,
    name: selectedType.name,
    description: selectedType.description,
    topElements,
    pairScores,
    finalElementScores: { ...finalElementScores },
  }
}
