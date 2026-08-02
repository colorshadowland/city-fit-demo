import type {
  CityMatchResult,
  DestinationCityId,
  MatchingStatus,
} from '@/types/matching'

export const requiredDestinationIds = [
  'fukuoka',
  'hiroshima',
  'nagasaki',
] as const satisfies readonly DestinationCityId[]

export function isDestinationCityId(
  cityId: string,
): cityId is DestinationCityId {
  return requiredDestinationIds.some(
    (destinationCityId) => destinationCityId === cityId,
  )
}

export function hasCompleteResult(result: CityMatchResult) {
  const { bestScenario } = result

  return (
    Number.isFinite(result.matchScore) &&
    result.destinationCityName.length > 0 &&
    bestScenario.destinationCityId === result.destinationCityId &&
    bestScenario.evaluationId.length > 0 &&
    Number.isFinite(bestScenario.matchScore) &&
    bestScenario.jobContext.jobId.length > 0 &&
    bestScenario.jobContext.roleTitle.length > 0 &&
    bestScenario.jobContext.companyName.length > 0 &&
    bestScenario.jobContext.originalJobLocation.length > 0 &&
    Number.isFinite(bestScenario.jobContext.annualSalary) &&
    bestScenario.livingScenario.id.length > 0 &&
    bestScenario.livingScenario.cityId === result.destinationCityId &&
    bestScenario.livingScenario.areaName.length > 0 &&
    Number.isFinite(bestScenario.livingScenario.monthlyRent) &&
    Number.isFinite(bestScenario.livingScenario.commuteMinutes) &&
    Number.isFinite(bestScenario.rentBurdenPercent)
  )
}

export function hasValidResults(
  matchingStatus: MatchingStatus,
  results: CityMatchResult[],
) {
  if (matchingStatus !== 'complete' || results.length !== 3) return false

  const destinationIds = new Set(
    results.map((result) => result.destinationCityId),
  )

  return (
    destinationIds.size === 3 &&
    requiredDestinationIds.every((cityId) => destinationIds.has(cityId)) &&
    results.every(
      (result, index) => result.rank === index + 1 && hasCompleteResult(result),
    )
  )
}
